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

export async function fetchPublishedJobs(): Promise<Job[]> {
  const response = await fetch('/api/jobs', { headers: { Accept: 'application/json' } })
  if (!response.ok) throw new Error('Gagal memuat lowongan.')
  const data = (await response.json()) as { jobs?: Job[] }
  return Array.isArray(data.jobs) ? data.jobs : []
}

export interface ApplyTarget {
  href: string
  label: string
}

export function getApplyTarget(job: Job, whatsapp: string): ApplyTarget {
  const message = [
    `Halo TSL, saya ingin melamar posisi ${job.title}.`,
    '',
    'Nama:',
    'Nomor telepon:',
    'Pengalaman singkat:',
  ].join('\n')

  if (job.applyChannel === 'email' && job.applyEmail) {
    const subject = encodeURIComponent(`Lamaran ${job.title}`)
    const body = encodeURIComponent(message)
    return {
      href: `mailto:${job.applyEmail}?subject=${subject}&body=${body}`,
      label: 'Lamar via Email',
    }
  }

  const digits = whatsapp.replace(/\D/g, '')
  return {
    href: `https://wa.me/${digits}?text=${encodeURIComponent(message)}`,
    label: 'Lamar via WhatsApp',
  }
}

export function formatClosingDate(value: string): string {
  if (!value) return ''
  const date = new Date(`${value}T00:00:00Z`)
  if (Number.isNaN(date.getTime())) return value
  return new Intl.DateTimeFormat('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(date)
}
