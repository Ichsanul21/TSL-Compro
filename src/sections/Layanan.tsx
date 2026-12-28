import { services } from '../data/content'
import { WaButton } from '../components/WaButton'
import { Wave } from '../components/Wave'

export function Layanan() {
  return (
    <section
      id="layanan"
      aria-labelledby="layanan-title"
      className="tone-dark relative overflow-hidden bg-[linear-gradient(160deg,#1c4f93_0%,#123a70_48%,#0a2145_100%)] text-white"
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-6 right-0 text-[clamp(6rem,17vw,14rem)] leading-none font-bold tracking-[-0.06em] text-white/10 select-none"
      >
        charter
      </span>

      <div className="relative z-10 mx-auto w-full max-w-[1360px] px-5 pt-20 pb-40 sm:px-8 lg:px-12 lg:pt-28 lg:pb-52">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <h2 id="layanan-title" className="display text-[clamp(2.4rem,5.2vw,4.25rem)] text-white lg:col-span-7">
            {services.titleLead} <span className="text-blush">{services.titleAccent}</span>
          </h2>
          <p className="max-w-[32rem] text-base leading-relaxed text-white/90 lg:col-span-5">{services.intro}</p>
        </div>

        <div className="mt-12 lg:mt-16">
          {services.items.map((item, index) => {
            const reversed = index === 1
            return (
              <article
                key={item.no}
                className="grid gap-6 border-t border-white/25 py-10 lg:grid-cols-12 lg:gap-8 lg:py-12"
              >
                <div className={`lg:col-span-5 ${reversed ? 'lg:order-2 lg:text-right' : ''}`}>
                  <p className="font-mono text-[10px] font-medium tracking-[0.18em] text-blush uppercase">
                    {item.idName}
                  </p>
                  <h3 className="display mt-2 text-[clamp(2.2rem,4.4vw,3.75rem)] text-white">{item.name}</h3>
                </div>

                <div className={`lg:col-span-7 ${reversed ? 'lg:order-1' : ''}`}>
                  <p className="max-w-[36rem] text-lg leading-relaxed text-white/90">{item.description}</p>

                  <ul className="mt-5 flex flex-col gap-2.5">
                    {item.points.map((point) => (
                      <li key={point} className="flex items-start gap-3 text-sm leading-relaxed text-white/85">
                        <span aria-hidden="true" className="mt-2.5 h-px w-4 shrink-0 bg-blush" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  <div className={`mt-7 ${reversed ? 'lg:flex lg:justify-start' : ''}`}>
                    <WaButton template={item.template} variant={index === 0 ? 'white' : 'on-dark'}>
                      {item.cta}
                    </WaButton>
                  </div>
                </div>
              </article>
            )
          })}
        </div>

        <div className="mt-12 border-t border-white/25 pt-8 lg:mt-16">
          <h3 className="font-mono text-[10px] font-medium tracking-[0.18em] text-blush uppercase">
            {services.planLabel}
          </h3>
          <div className="mt-5 grid gap-6 sm:grid-cols-2">
            {services.planItems.map((plan) => (
              <div key={plan.label}>
                <p className="text-sm font-semibold text-white">{plan.label}</p>
                <ul className="mt-3 flex flex-col gap-2">
                  {plan.points.map((point) => (
                    <li key={point} className="flex items-start gap-3 text-sm leading-relaxed text-white/85">
                      <span aria-hidden="true" className="mt-2.5 h-px w-4 shrink-0 bg-blush" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <p className="mt-8 text-sm text-white/85">{services.note}</p>
      </div>

      <Wave tone="toPaperFromDeep" />
    </section>
  )
}
