import { upcoming } from '../data/content'
import { Wave } from '../components/Wave'

export function SegeraHadir() {
  return (
    <section id="segera-hadir" aria-labelledby="segera-hadir-title" className="relative overflow-hidden bg-blush text-ink">
      <div className="wrap pt-20 pb-40 lg:pt-28 lg:pb-52">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <h2
            id="segera-hadir-title"
            className="display max-w-[12ch] text-[clamp(2.4rem,5.2vw,4.25rem)] text-ink lg:col-span-7"
          >
            {upcoming.titleLead} <span className="text-brand-strong">{upcoming.titleAccent}</span>
          </h2>
          <p className="max-w-[32rem] text-base leading-relaxed text-steel lg:col-span-5">{upcoming.intro}</p>
        </div>

        <div className="mt-10 grid gap-8 border-t border-ink/15 pt-8 sm:grid-cols-2 lg:mt-14 lg:gap-12">
          {upcoming.groups.map((group) => (
            <div key={group.label}>
              <h3 className="font-mono text-[10px] font-semibold tracking-[0.18em] text-brand-strong uppercase">
                {group.label}
              </h3>
              <ul className="mt-5 flex flex-col gap-3">
                {group.points.map((point) => (
                  <li key={point} className="flex items-start gap-3 text-base leading-relaxed text-ink-soft sm:text-lg">
                    <span aria-hidden="true" className="mt-3 h-px w-5 shrink-0 bg-brand" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <Wave tone="toPaper" />
    </section>
  )
}
