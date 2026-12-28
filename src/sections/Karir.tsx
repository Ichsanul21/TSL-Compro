import { useCallback, useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { ArrowUpRight, ChevronLeft, X } from 'lucide-react'
import { careers, company } from '../data/content'
import {
  fetchPublishedJobs,
  formatClosingDate,
  getApplyTarget,
  type Job,
} from '../lib/jobs'
import { Wave } from '../components/Wave'

export function Karir() {
  const [jobs, setJobs] = useState<Job[] | null>(null)
  const [loadError, setLoadError] = useState(false)
  const [open, setOpen] = useState(false)
  const [selected, setSelected] = useState<Job | null>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)

  const loadJobs = useCallback(async () => {
    setLoadError(false)
    try {
      const data = await fetchPublishedJobs()
      setJobs(data)
    } catch {
      setJobs(null)
      setLoadError(true)
    }
  }, [])

  useEffect(() => {
    void loadJobs()
  }, [loadJobs])

  useEffect(() => {
    if (!open) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const focusTimer = window.setTimeout(() => closeRef.current?.focus(), 0)

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        setOpen(false)
        return
      }
      if (event.key !== 'Tab') return
      const panel = panelRef.current
      if (!panel) return
      const focusable = Array.from(
        panel.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      ).filter((element) => element.offsetParent !== null)
      if (!focusable.length) {
        event.preventDefault()
        panel.focus()
        return
      }
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => {
      window.clearTimeout(focusTimer)
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKeyDown)
      triggerRef.current?.focus()
    }
  }, [open])

  const openModal = () => {
    setSelected(null)
    setOpen(true)
    if (!jobs && !loadError) void loadJobs()
  }

  const modal = open
    ? createPortal(
        <div className="fixed inset-0 z-[80] flex items-center justify-center p-4 sm:p-6">
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-ink/65 backdrop-blur-sm"
            onClick={() => setOpen(false)}
          />
          <div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="karir-modal-title"
            tabIndex={-1}
            className="relative z-10 flex max-h-[min(88svh,760px)] w-full max-w-2xl flex-col overflow-hidden rounded-[1.75rem] bg-paper text-ink shadow-[0_32px_80px_-32px_rgba(8,24,48,0.65)] outline-none"
          >
            <div className="flex items-start justify-between gap-4 border-b border-ink/10 p-5 sm:p-7">
              <div className="min-w-0">
                <p className="font-mono text-[10px] font-semibold tracking-[0.16em] text-brand-strong uppercase">
                  {selected ? careers.detailEyebrow : careers.modalEyebrow}
                </p>
                <h2
                  id="karir-modal-title"
                  className="display mt-1.5 text-[clamp(1.5rem,3vw,2rem)] break-words text-ink"
                >
                  {selected ? selected.title : careers.modalTitle}
                </h2>
              </div>
              <button
                ref={closeRef}
                type="button"
                aria-label={careers.closeLabel}
                onClick={() => setOpen(false)}
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-ink/20 text-ink transition-colors hover:bg-brand-soft-2"
              >
                <X size={20} strokeWidth={2} aria-hidden="true" />
              </button>
            </div>

            <div className="overflow-y-auto overscroll-contain p-5 sm:p-7">
              {selected ? (
                <JobDetail job={selected} onBack={() => setSelected(null)} />
              ) : loadError ? (
                <div className="flex flex-col items-start gap-4">
                  <p className="text-base leading-relaxed text-steel">{careers.loadError}</p>
                  <button
                    type="button"
                    onClick={() => void loadJobs()}
                    className="inline-flex min-h-11 items-center justify-center rounded-full border border-ink/25 px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-brand-strong hover:bg-brand-strong hover:text-white"
                  >
                    {careers.retryLabel}
                  </button>
                </div>
              ) : jobs === null ? (
                <p className="text-base text-steel">{careers.loading}</p>
              ) : jobs.length === 0 ? (
                <p className="text-base leading-relaxed text-steel">{careers.empty}</p>
              ) : (
                <ul className="flex flex-col">
                  {jobs.map((job) => (
                    <li
                      key={job.id}
                      className="flex flex-col gap-4 border-b border-ink/10 py-5 first:pt-0 last:border-b-0 last:pb-0 sm:flex-row sm:items-start sm:justify-between"
                    >
                      <div className="min-w-0">
                        <JobMeta job={job} />
                        <h3 className="display mt-2 text-xl text-ink sm:text-2xl">{job.title}</h3>
                        {job.description ? (
                          <p className="mt-2 line-clamp-2 max-w-[34rem] text-sm leading-relaxed text-steel">
                            {job.description}
                          </p>
                        ) : null}
                      </div>
                      <button
                        type="button"
                        onClick={() => setSelected(job)}
                        className="inline-flex min-h-11 shrink-0 items-center justify-center gap-1.5 self-start rounded-full border border-brand-strong px-5 py-2 text-sm font-semibold text-brand-strong transition-colors hover:bg-brand-strong hover:text-white"
                      >
                        {careers.detailLabel}
                        <ArrowUpRight size={15} strokeWidth={2} aria-hidden="true" />
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>,
        document.body,
      )
    : null

  return (
    <section id="karir" aria-labelledby="karir-title" className="relative overflow-hidden bg-mist text-ink">
      <div className="wrap pt-20 pb-40 lg:pt-28 lg:pb-52">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <h2
            id="karir-title"
            className="display max-w-[18ch] text-[clamp(2.4rem,5.2vw,4.25rem)] text-ink lg:col-span-7"
          >
            {careers.titleLead} <span className="text-brand-strong">{careers.titleAccent}</span>
          </h2>
          <div className="lg:col-span-5">
            <p className="max-w-[32rem] text-base leading-relaxed text-steel">{careers.intro}</p>
            <button
              ref={triggerRef}
              type="button"
              onClick={openModal}
              className="mt-6 inline-flex min-h-12 items-center justify-center rounded-full border border-brand-strong bg-brand-strong px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-brand-dark hover:bg-brand-dark"
            >
              {careers.ctaLabel}
            </button>
            <p className="mt-4 max-w-[32rem] text-xs leading-relaxed text-steel">{careers.note}</p>
          </div>
        </div>
      </div>

      <Wave tone="toBlush" />
      {modal}
    </section>
  )
}

function JobMeta({ job }: { job: Job }) {
  const meta = [job.department, job.employmentType, job.location].filter(Boolean)
  if (!meta.length) return null
  return (
    <p className="font-mono text-[10px] leading-relaxed font-medium tracking-[0.12em] text-steel uppercase">
      {meta.join(' · ')}
    </p>
  )
}

function JobDetail({ job, onBack }: { job: Job; onBack: () => void }) {
  const target = getApplyTarget(job, company.whatsapp)
  const closing = formatClosingDate(job.closingDate)

  return (
    <article className="flex flex-col gap-6">
      <button
        type="button"
        onClick={onBack}
        className="inline-flex min-h-11 w-fit items-center gap-2 rounded-full border border-ink/20 px-4 py-2 text-sm font-semibold text-ink transition-colors hover:border-brand-strong hover:bg-brand-strong hover:text-white"
      >
        <ChevronLeft size={16} strokeWidth={2} aria-hidden="true" />
        {careers.backLabel}
      </button>

      <div>
        <JobMeta job={job} />
        <p className="mt-4 text-base leading-relaxed whitespace-pre-line text-ink-soft">{job.description}</p>
        {closing ? (
          <p className="mt-4 font-mono text-[11px] font-medium tracking-[0.08em] text-brand-strong uppercase">
            {careers.closingPrefix}: {closing}
          </p>
        ) : null}
      </div>

      {job.responsibilities.length > 0 ? (
        <DetailList title="Tanggung jawab" items={job.responsibilities} />
      ) : null}

      {job.requirements.length > 0 ? (
        <DetailList title="Kualifikasi" items={job.requirements} />
      ) : null}

      <div className="border-t border-ink/10 pt-5">
        <a
          href={target.href}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-brand-strong bg-brand-strong px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-brand-dark hover:bg-brand-dark"
        >
          {target.label}
          <ArrowUpRight size={16} strokeWidth={2} aria-hidden="true" />
        </a>
      </div>
    </article>
  )
}

function DetailList({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <h3 className="font-mono text-[10px] font-semibold tracking-[0.16em] text-brand-strong uppercase">
        {title}
      </h3>
      <ul className="mt-3 flex flex-col gap-2.5">
        {items.map((item) => (
          <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-ink-soft sm:text-base">
            <span aria-hidden="true" className="mt-2.5 h-px w-4 shrink-0 bg-brand" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
