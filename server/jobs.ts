import type { DbClient } from './db.js'

export type JobStatus = 'draft' | 'published'
export type ApplyChannel = 'whatsapp' | 'email'

export interface Job {
  id: number
  slug: string
  title: string
  department: string
  location: string
  employmentType: string
  description: string
  responsibilities: string[]
  requirements: string[]
  closingDate: string
  applyChannel: ApplyChannel
  applyEmail: string
  status: JobStatus
  createdAt: string
  updatedAt: string
}

export interface JobInput {
  slug: string
  title: string
  department: string
  location: string
  employmentType: string
  description: string
  responsibilities: string[]
  requirements: string[]
  closingDate: string
  applyChannel: ApplyChannel
  applyEmail: string
  status: JobStatus
}

interface JobRow {
  id: number
  slug: string
  title: string
  department: string
  location: string
  employment_type: string
  description: string
  responsibilities: string
  requirements: string
  closing_date: string
  apply_channel: string
  apply_email: string
  status: string
  created_at: string
  updated_at: string
}

function parseList(value: string): string[] {
  try {
    const parsed: unknown = JSON.parse(value)
    return Array.isArray(parsed) ? parsed.filter((item): item is string => typeof item === 'string') : []
  } catch {
    return []
  }
}

function mapJob(row: JobRow): Job {
  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    department: row.department,
    location: row.location,
    employmentType: row.employment_type,
    description: row.description,
    responsibilities: parseList(row.responsibilities),
    requirements: parseList(row.requirements),
    closingDate: row.closing_date,
    applyChannel: row.apply_channel === 'email' ? 'email' : 'whatsapp',
    applyEmail: row.apply_email,
    status: row.status === 'published' ? 'published' : 'draft',
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  }
}

export function slugify(value: string): string {
  const slug = value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80)
  return slug || 'lowongan'
}

function text(value: unknown, maxLength: number): string {
  return typeof value === 'string' ? value.trim().slice(0, maxLength) : ''
}

function lines(value: unknown): string[] {
  const items = Array.isArray(value)
    ? value
    : typeof value === 'string'
      ? value.split(/\r?\n/)
      : []
  return items
    .map((item) => String(item).trim().slice(0, 500))
    .filter(Boolean)
    .slice(0, 40)
}

export function normalizeJobInput(body: unknown): { data?: JobInput; error?: string } {
  if (!body || typeof body !== 'object') return { error: 'Data lowongan tidak valid.' }
  const raw = body as Record<string, unknown>
  const title = text(raw.title, 200)
  const description = text(raw.description, 10000)
  if (!title) return { error: 'Judul lowongan wajib diisi.' }
  if (!description) return { error: 'Deskripsi lowongan wajib diisi.' }

  const status = raw.status === 'published' ? 'published' : 'draft'
  const applyChannel: ApplyChannel = raw.applyChannel === 'email' ? 'email' : 'whatsapp'
  const applyEmail = text(raw.applyEmail, 254)
  if (applyChannel === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(applyEmail)) {
    return { error: 'Email lamaran wajib diisi dan valid untuk kanal Email.' }
  }

  const closingDate = text(raw.closingDate, 10)
  if (closingDate && !/^\d{4}-\d{2}-\d{2}$/.test(closingDate)) {
    return { error: 'Format batas lamaran tidak valid.' }
  }

  const slugInput = text(raw.slug, 100)
  return {
    data: {
      slug: slugify(slugInput || title),
      title,
      department: text(raw.department, 120),
      location: text(raw.location, 160),
      employmentType: text(raw.employmentType, 80),
      description,
      responsibilities: lines(raw.responsibilities),
      requirements: lines(raw.requirements),
      closingDate,
      applyChannel,
      applyEmail: applyChannel === 'email' ? applyEmail : '',
      status,
    },
  }
}

async function uniqueSlug(db: DbClient, base: string, excludeId?: number): Promise<string> {
  let candidate = base
  let suffix = 2
  for (;;) {
    const row = excludeId
      ? await db.get<{ id: number }>('SELECT id FROM jobs WHERE slug = ? AND id <> ?', [candidate, excludeId])
      : await db.get<{ id: number }>('SELECT id FROM jobs WHERE slug = ?', [candidate])
    if (!row) return candidate
    candidate = `${base.slice(0, 72)}-${suffix}`
    suffix += 1
  }
}

export async function listPublishedJobs(db: DbClient): Promise<Job[]> {
  const rows = await db.all<JobRow>(
    "SELECT * FROM jobs WHERE status = 'published' ORDER BY created_at DESC, id DESC",
  )
  return rows.map(mapJob)
}

export async function listAllJobs(db: DbClient): Promise<Job[]> {
  const rows = await db.all<JobRow>('SELECT * FROM jobs ORDER BY updated_at DESC, id DESC')
  return rows.map(mapJob)
}

export async function getPublishedJobBySlug(db: DbClient, slug: string): Promise<Job | undefined> {
  const row = await db.get<JobRow>("SELECT * FROM jobs WHERE slug = ? AND status = 'published'", [slug])
  return row ? mapJob(row) : undefined
}

export async function getJobById(db: DbClient, id: number): Promise<Job | undefined> {
  const row = await db.get<JobRow>('SELECT * FROM jobs WHERE id = ?', [id])
  return row ? mapJob(row) : undefined
}

export async function createJob(db: DbClient, input: JobInput): Promise<Job> {
  const now = new Date().toISOString()
  const slug = await uniqueSlug(db, input.slug || slugify(input.title))
  const result = await db.run(
    `INSERT INTO jobs (
      slug, title, department, location, employment_type, description,
      responsibilities, requirements, closing_date, apply_channel, apply_email,
      status, created_at, updated_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      slug,
      input.title,
      input.department,
      input.location,
      input.employmentType,
      input.description,
      JSON.stringify(input.responsibilities),
      JSON.stringify(input.requirements),
      input.closingDate,
      input.applyChannel,
      input.applyEmail,
      input.status,
      now,
      now,
    ],
  )
  const job = await getJobById(db, result.lastInsertId ?? 0)
  if (!job) throw new Error('Gagal membaca lowongan yang baru dibuat.')
  return job
}

export async function updateJob(db: DbClient, id: number, input: JobInput): Promise<Job | undefined> {
  const existing = await getJobById(db, id)
  if (!existing) return undefined
  const slug = await uniqueSlug(db, input.slug || slugify(input.title), id)
  const now = new Date().toISOString()
  await db.run(
    `UPDATE jobs SET
      slug = ?, title = ?, department = ?, location = ?, employment_type = ?,
      description = ?, responsibilities = ?, requirements = ?, closing_date = ?,
      apply_channel = ?, apply_email = ?, status = ?, updated_at = ?
    WHERE id = ?`,
    [
      slug,
      input.title,
      input.department,
      input.location,
      input.employmentType,
      input.description,
      JSON.stringify(input.responsibilities),
      JSON.stringify(input.requirements),
      input.closingDate,
      input.applyChannel,
      input.applyEmail,
      input.status,
      now,
      id,
    ],
  )
  return getJobById(db, id)
}

export async function deleteJob(db: DbClient, id: number): Promise<boolean> {
  const result = await db.run('DELETE FROM jobs WHERE id = ?', [id])
  return result.changes > 0
}
