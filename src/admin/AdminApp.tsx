import { useCallback, useEffect, useState, type FormEvent } from 'react'
import { ArrowLeft, LogOut, Pencil, Plus, Trash2 } from 'lucide-react'
import type { ApplyChannel, Job, JobInput, JobStatus } from '../lib/jobs'

class ApiError extends Error {
  status: number
  constructor(message: string, status: number) {
    super(message)
    this.status = status
  }
}

async function request<T>(url: string, options: RequestInit = {}): Promise<T> {
  const headers = new Headers(options.headers)
  headers.set('Accept', 'application/json')
  if (options.body) headers.set('Content-Type', 'application/json')
  const response = await fetch(url, { credentials: 'same-origin', ...options, headers })
  const data = (await response.json().catch(() => ({}))) as { error?: string }
  if (!response.ok) {
    throw new ApiError(data.error || `Permintaan gagal (${response.status}).`, response.status)
  }
  return data as T
}

interface FormState {
  title: string
  slug: string
  department: string
  location: string
  employmentType: string
  description: string
  responsibilitiesText: string
  requirementsText: string
  closingDate: string
  applyChannel: ApplyChannel
  applyEmail: string
  status: JobStatus
}

const emptyForm: FormState = {
  title: '',
  slug: '',
  department: '',
  location: 'Samarinda, Kalimantan Timur',
  employmentType: '',
  description: '',
  responsibilitiesText: '',
  requirementsText: '',
  closingDate: '',
  applyChannel: 'whatsapp',
  applyEmail: '',
  status: 'draft',
}

function jobToForm(job: Job): FormState {
  return {
    title: job.title,
    slug: job.slug,
    department: job.department,
    location: job.location,
    employmentType: job.employmentType,
    description: job.description,
    responsibilitiesText: job.responsibilities.join('\n'),
    requirementsText: job.requirements.join('\n'),
    closingDate: job.closingDate,
    applyChannel: job.applyChannel,
    applyEmail: job.applyEmail,
    status: job.status,
  }
}

function formToInput(form: FormState): JobInput {
  return {
    title: form.title,
    slug: form.slug,
    department: form.department,
    location: form.location,
    employmentType: form.employmentType,
    description: form.description,
    responsibilities: form.responsibilitiesText
      .split(/\r?\n/)
      .map((line) => line.trim())
      .filter(Boolean),
    requirements: form.requirementsText
      .split(/\r?\n/)
      .map((line) => line.trim())
      .filter(Boolean),
    closingDate: form.closingDate,
    applyChannel: form.applyChannel,
    applyEmail: form.applyEmail,
    status: form.status,
  }
}

function jobPayload(job: Job, status: JobStatus): JobInput {
  return {
    title: job.title,
    slug: job.slug,
    department: job.department,
    location: job.location,
    employmentType: job.employmentType,
    description: job.description,
    responsibilities: job.responsibilities,
    requirements: job.requirements,
    closingDate: job.closingDate,
    applyChannel: job.applyChannel,
    applyEmail: job.applyEmail,
    status,
  }
}

export default function AdminApp() {
  const [user, setUser] = useState<{ email: string } | null | undefined>(undefined)
  const [jobs, setJobs] = useState<Job[]>([])
  const [view, setView] = useState<'list' | 'form'>('list')
  const [editing, setEditing] = useState<Job | null>(null)
  const [form, setForm] = useState<FormState>(emptyForm)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    document.title = 'Admin Karir | PT Teratai Sejahtera Line'
    let robots = document.querySelector<HTMLMetaElement>('meta[name="robots"]')
    if (!robots) {
      robots = document.createElement('meta')
      robots.name = 'robots'
      document.head.appendChild(robots)
    }
    robots.content = 'noindex, nofollow'
  }, [])

  const loadJobs = useCallback(async () => {
    setLoading(true)
    setError('')
    try {
      const data = await request<{ jobs: Job[] }>('/api/admin/jobs')
      setJobs(data.jobs)
    } catch (err) {
      if (err instanceof ApiError && err.status === 401) {
        setUser(null)
      } else {
        setError(err instanceof Error ? err.message : 'Gagal memuat lowongan.')
      }
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    let active = true
    request<{ email: string | null }>('/api/admin/me')
      .then((data) => {
        if (active) setUser(data.email ? { email: data.email } : null)
      })
      .catch(() => {
        if (active) setUser(null)
      })
    return () => {
      active = false
    }
  }, [])

  useEffect(() => {
    if (user) void loadJobs()
  }, [user, loadJobs])

  const logout = async () => {
    await request('/api/admin/logout', { method: 'POST', body: '{}' }).catch(() => undefined)
    setUser(null)
    setJobs([])
    setView('list')
  }

  if (user === undefined) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-mist text-sm text-steel">
        Memuat halaman admin...
      </div>
    )
  }

  if (!user) {
    return <Login onLoggedIn={(email) => setUser({ email })} />
  }

  const startCreate = () => {
    setEditing(null)
    setForm(emptyForm)
    setError('')
    setView('form')
  }

  const startEdit = (job: Job) => {
    setEditing(job)
    setForm(jobToForm(job))
    setError('')
    setView('form')
  }

  const saveJob = async (event: FormEvent) => {
    event.preventDefault()
    setSaving(true)
    setError('')
    try {
      const payload = formToInput(form)
      if (editing) {
        await request<{ job: Job }>(`/api/admin/jobs/${editing.id}`, {
          method: 'PUT',
          body: JSON.stringify(payload),
        })
      } else {
        await request<{ job: Job }>('/api/admin/jobs', {
          method: 'POST',
          body: JSON.stringify(payload),
        })
      }
      setView('list')
      setEditing(null)
      setForm(emptyForm)
      await loadJobs()
    } catch (err) {
      if (err instanceof ApiError && err.status === 401) setUser(null)
      else setError(err instanceof Error ? err.message : 'Gagal menyimpan lowongan.')
    } finally {
      setSaving(false)
    }
  }

  const toggleStatus = async (job: Job) => {
    setError('')
    const nextStatus: JobStatus = job.status === 'published' ? 'draft' : 'published'
    try {
      await request<{ job: Job }>(`/api/admin/jobs/${job.id}`, {
        method: 'PUT',
        body: JSON.stringify(jobPayload(job, nextStatus)),
      })
      await loadJobs()
    } catch (err) {
      if (err instanceof ApiError && err.status === 401) setUser(null)
      else setError(err instanceof Error ? err.message : 'Gagal mengubah status lowongan.')
    }
  }

  const removeJob = async (job: Job) => {
    if (!window.confirm(`Hapus lowongan "${job.title}"? Tindakan ini tidak dapat dibatalkan.`)) return
    setError('')
    try {
      await request(`/api/admin/jobs/${job.id}`, { method: 'DELETE' })
      await loadJobs()
    } catch (err) {
      if (err instanceof ApiError && err.status === 401) setUser(null)
      else setError(err instanceof Error ? err.message : 'Gagal menghapus lowongan.')
    }
  }

  const inputClass =
    'mt-1.5 w-full rounded-xl border border-line bg-paper px-3.5 py-2.5 text-sm text-ink outline-none transition-colors focus:border-brand-strong'
  const labelClass = 'font-mono text-[10px] font-semibold tracking-[0.12em] text-steel uppercase'

  return (
    <div className="min-h-screen bg-mist text-ink">
      <header className="border-b border-line bg-paper">
        <div className="wrap flex min-h-[72px] items-center justify-between gap-4 py-3">
          <div className="flex items-center gap-3">
            <img src="/logo-tsl-mark.png" alt="" width={400} height={284} className="h-10 w-auto" />
            <div className="leading-tight">
              <p className="text-sm font-bold text-ink">Admin Karir TSL</p>
              <p className="font-mono text-[9px] tracking-[0.12em] text-steel uppercase">Kelola lowongan</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <span className="hidden text-xs text-steel sm:block">{user.email}</span>
            <button
              type="button"
              onClick={() => void logout()}
              className="inline-flex min-h-11 items-center gap-2 rounded-full border border-ink/20 px-4 py-2 text-sm font-semibold text-ink transition-colors hover:border-brand-strong hover:bg-brand-strong hover:text-white"
            >
              <LogOut size={16} strokeWidth={2} aria-hidden="true" />
              Keluar
            </button>
          </div>
        </div>
      </header>

      <main className="wrap py-10 lg:py-14">
        {view === 'list' ? (
          <>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h1 className="display text-[clamp(2rem,4vw,3rem)] text-ink">Daftar Lowongan</h1>
                <p className="mt-2 max-w-[36rem] text-sm leading-relaxed text-steel">
                  Lowongan berstatus published tampil di popup Karir pada situs. Draft hanya terlihat di halaman ini.
                </p>
              </div>
              <button
                type="button"
                onClick={startCreate}
                className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 self-start rounded-full bg-brand-strong px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-dark sm:self-auto"
              >
                <Plus size={17} strokeWidth={2} aria-hidden="true" />
                Tambah lowongan
              </button>
            </div>

            {error ? (
              <p role="alert" className="mt-5 rounded-xl border border-brand-strong/30 bg-paper px-4 py-3 text-sm text-brand-dark">
                {error}
              </p>
            ) : null}

            {loading && jobs.length === 0 ? (
              <p className="mt-8 text-sm text-steel">Memuat lowongan...</p>
            ) : jobs.length === 0 ? (
              <div className="mt-8 rounded-2xl border border-dashed border-ink/20 bg-paper p-6 sm:p-8">
                <p className="text-base font-semibold text-ink">Belum ada lowongan.</p>
                <p className="mt-1 text-sm leading-relaxed text-steel">
                  Tambahkan lowongan pertama. Simpan sebagai draft atau langsung published.
                </p>
              </div>
            ) : (
              <ul className="mt-8 flex flex-col gap-3">
                {jobs.map((job) => (
                  <li
                    key={job.id}
                    className="rounded-2xl border border-line bg-paper p-5 sm:p-6"
                  >
                    <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <span
                            className={`inline-flex items-center rounded-full px-3 py-1 font-mono text-[10px] font-semibold tracking-[0.1em] uppercase ${
                              job.status === 'published'
                                ? 'bg-brand-strong text-white'
                                : 'border border-ink/20 text-steel'
                            }`}
                          >
                            {job.status === 'published' ? 'Published' : 'Draft'}
                          </span>
                          <span className="font-mono text-[10px] tracking-[0.08em] text-steel uppercase">
                            /{job.slug}
                          </span>
                        </div>
                        <h2 className="display mt-3 text-2xl text-ink">{job.title}</h2>
                        <p className="mt-1.5 text-sm text-steel">
                          {[job.department, job.employmentType, job.location].filter(Boolean).join(' · ') || 'Tanpa detail tambahan'}
                        </p>
                        <p className="mt-3 line-clamp-2 max-w-[48rem] text-sm leading-relaxed text-ink-soft">
                          {job.description}
                        </p>
                      </div>
                      <div className="flex shrink-0 flex-wrap gap-2">
                        <button
                          type="button"
                          onClick={() => startEdit(job)}
                          className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-ink/20 px-4 py-2 text-sm font-semibold text-ink transition-colors hover:border-brand-strong hover:bg-brand-strong hover:text-white"
                        >
                          <Pencil size={15} strokeWidth={2} aria-hidden="true" />
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => void toggleStatus(job)}
                          className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-brand-strong px-4 py-2 text-sm font-semibold text-brand-strong transition-colors hover:bg-brand-strong hover:text-white"
                        >
                          {job.status === 'published' ? 'Jadikan draft' : 'Publish'}
                        </button>
                        <button
                          type="button"
                          onClick={() => void removeJob(job)}
                          aria-label={`Hapus lowongan ${job.title}`}
                          className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-ink/20 px-4 py-2 text-sm font-semibold text-ink transition-colors hover:border-brand-dark hover:bg-brand-dark hover:text-white"
                        >
                          <Trash2 size={15} strokeWidth={2} aria-hidden="true" />
                          Hapus
                        </button>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </>
        ) : (
          <>
            <button
              type="button"
              onClick={() => {
                setView('list')
                setError('')
              }}
              className="inline-flex min-h-11 items-center gap-2 rounded-full border border-ink/20 px-4 py-2 text-sm font-semibold text-ink transition-colors hover:border-brand-strong hover:bg-brand-strong hover:text-white"
            >
              <ArrowLeft size={16} strokeWidth={2} aria-hidden="true" />
              Kembali ke daftar
            </button>
            <h1 className="display mt-6 text-[clamp(2rem,4vw,3rem)] text-ink">
              {editing ? 'Edit Lowongan' : 'Tambah Lowongan'}
            </h1>

            {error ? (
              <p role="alert" className="mt-5 rounded-xl border border-brand-strong/30 bg-paper px-4 py-3 text-sm text-brand-dark">
                {error}
              </p>
            ) : null}

            <form onSubmit={saveJob} className="mt-8 flex max-w-3xl flex-col gap-5 rounded-2xl border border-line bg-paper p-5 sm:p-7">
              <div className="grid gap-5 sm:grid-cols-2">
                <label className={`${labelClass} sm:col-span-2`}>
                  Judul lowongan
                  <input
                    required
                    value={form.title}
                    onChange={(event) => setForm({ ...form, title: event.target.value })}
                    className={inputClass}
                    maxLength={200}
                  />
                </label>
                <label className={labelClass}>
                  Slug
                  <input
                    value={form.slug}
                    onChange={(event) => setForm({ ...form, slug: event.target.value })}
                    placeholder="otomatis dari judul"
                    className={inputClass}
                    maxLength={80}
                  />
                </label>
                <label className={labelClass}>
                  Departemen
                  <input
                    value={form.department}
                    onChange={(event) => setForm({ ...form, department: event.target.value })}
                    placeholder="Operasional"
                    className={inputClass}
                    maxLength={120}
                  />
                </label>
                <label className={labelClass}>
                  Lokasi
                  <input
                    value={form.location}
                    onChange={(event) => setForm({ ...form, location: event.target.value })}
                    className={inputClass}
                    maxLength={160}
                  />
                </label>
                <label className={labelClass}>
                  Tipe kerja
                  <input
                    value={form.employmentType}
                    onChange={(event) => setForm({ ...form, employmentType: event.target.value })}
                    placeholder="Penuh waktu"
                    className={inputClass}
                    maxLength={80}
                  />
                </label>
              </div>

              <label className={labelClass}>
                Deskripsi
                <textarea
                  required
                  rows={4}
                  value={form.description}
                  onChange={(event) => setForm({ ...form, description: event.target.value })}
                  className={inputClass}
                  maxLength={10000}
                />
              </label>
              <label className={labelClass}>
                Tanggung jawab
                <textarea
                  rows={4}
                  value={form.responsibilitiesText}
                  onChange={(event) => setForm({ ...form, responsibilitiesText: event.target.value })}
                  placeholder="Satu poin per baris"
                  className={inputClass}
                />
              </label>
              <label className={labelClass}>
                Kualifikasi
                <textarea
                  rows={4}
                  value={form.requirementsText}
                  onChange={(event) => setForm({ ...form, requirementsText: event.target.value })}
                  placeholder="Satu poin per baris"
                  className={inputClass}
                />
              </label>

              <div className="grid gap-5 sm:grid-cols-2">
                <label className={labelClass}>
                  Batas lamaran
                  <input
                    type="date"
                    value={form.closingDate}
                    onChange={(event) => setForm({ ...form, closingDate: event.target.value })}
                    className={inputClass}
                  />
                </label>
                <label className={labelClass}>
                  Status
                  <select
                    value={form.status}
                    onChange={(event) => setForm({ ...form, status: event.target.value as JobStatus })}
                    className={inputClass}
                  >
                    <option value="draft">Draft</option>
                    <option value="published">Published</option>
                  </select>
                </label>
                <label className={labelClass}>
                  Kanal lamaran
                  <select
                    value={form.applyChannel}
                    onChange={(event) => setForm({ ...form, applyChannel: event.target.value as ApplyChannel })}
                    className={inputClass}
                  >
                    <option value="whatsapp">WhatsApp</option>
                    <option value="email">Email</option>
                  </select>
                </label>
                {form.applyChannel === 'email' ? (
                  <label className={labelClass}>
                    Email lamaran
                    <input
                      type="email"
                      required
                      value={form.applyEmail}
                      onChange={(event) => setForm({ ...form, applyEmail: event.target.value })}
                      className={inputClass}
                      maxLength={254}
                    />
                  </label>
                ) : null}
              </div>

              <div className="flex flex-wrap gap-3 border-t border-ink/10 pt-5">
                <button
                  type="submit"
                  disabled={saving}
                  className="inline-flex min-h-12 items-center justify-center rounded-full bg-brand-strong px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-dark disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {saving ? 'Menyimpan...' : 'Simpan lowongan'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setView('list')
                    setError('')
                  }}
                  className="inline-flex min-h-12 items-center justify-center rounded-full border border-ink/20 px-6 py-3 text-sm font-semibold text-ink transition-colors hover:border-brand-strong hover:bg-brand-strong hover:text-white"
                >
                  Batal
                </button>
              </div>
            </form>
          </>
        )}
      </main>
    </div>
  )
}

function Login({ onLoggedIn }: { onLoggedIn: (email: string) => void }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const submit = async (event: FormEvent) => {
    event.preventDefault()
    setSubmitting(true)
    setError('')
    try {
      const data = await request<{ email: string }>('/api/admin/login', {
        method: 'POST',
        body: JSON.stringify({ email, password }),
      })
      onLoggedIn(data.email)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Gagal masuk.')
    } finally {
      setSubmitting(false)
    }
  }

  const inputClass =
    'mt-1.5 w-full rounded-xl border border-line bg-paper px-3.5 py-2.5 text-sm text-ink outline-none transition-colors focus:border-brand-strong'
  const labelClass = 'font-mono text-[10px] font-semibold tracking-[0.12em] text-steel uppercase'

  return (
    <div className="flex min-h-screen items-center justify-center bg-mist px-5 py-12 text-ink">
      <div className="w-full max-w-md rounded-[1.75rem] border border-line bg-paper p-6 shadow-[0_24px_60px_-36px_rgba(15,58,120,0.45)] sm:p-8">
        <img src="/logo-tsl-mark.png" alt="Logo PT Teratai Sejahtera Line" width={400} height={284} className="h-12 w-auto" />
        <h1 className="display mt-5 text-3xl text-ink">Admin Karir</h1>
        <p className="mt-2 text-sm leading-relaxed text-steel">
          Masuk untuk mengelola daftar lowongan PT Teratai Sejahtera Line.
        </p>
        <form onSubmit={submit} className="mt-7 flex flex-col gap-4">
          <label className={labelClass}>
            Email admin
            <input
              type="email"
              required
              autoComplete="username"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              className={inputClass}
            />
          </label>
          <label className={labelClass}>
            Kata sandi
            <input
              type="password"
              required
              autoComplete="current-password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              className={inputClass}
            />
          </label>
          {error ? (
            <p role="alert" className="rounded-xl border border-brand-strong/30 bg-blush px-4 py-3 text-sm text-brand-dark">
              {error}
            </p>
          ) : null}
          <button
            type="submit"
            disabled={submitting}
            className="mt-1 inline-flex min-h-12 items-center justify-center rounded-full bg-brand-strong px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-dark disabled:cursor-not-allowed disabled:opacity-60"
          >
            {submitting ? 'Memeriksa...' : 'Masuk'}
          </button>
        </form>
        <a href="/" className="mt-6 inline-flex min-h-11 items-center text-sm font-semibold text-brand-strong underline underline-offset-4">
          Kembali ke situs
        </a>
      </div>
    </div>
  )
}
