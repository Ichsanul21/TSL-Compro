import { capability } from '../data/content'
import { WaButton } from '../components/WaButton'
import { Wave } from '../components/Wave'

export function Kapabilitas() {
  const [fleet, power, length, capacity] = capability.rows

  return (
    <section
      id="kapabilitas"
      aria-labelledby="kapabilitas-title"
      className="relative overflow-hidden bg-mist text-ink"
    >
      <div className="wrap pt-20 pb-40 lg:pt-28 lg:pb-52">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <h2 id="kapabilitas-title" className="display max-w-[20ch] text-[clamp(2.4rem,5.2vw,4.25rem)] text-ink">
              {capability.titleLead} <span className="text-brand-strong">{capability.titleAccent}</span>
            </h2>

            <div className="mt-6 max-w-[40rem]">
              {capability.paragraphs.map((paragraph, index) => (
                <p
                  key={paragraph}
                  className={`text-base leading-[1.7] text-steel sm:text-lg ${index > 0 ? 'mt-4' : ''}`}
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          <figure className="drift-b mx-auto hidden w-full max-w-[290px] sm:block lg:col-span-4 lg:ml-auto">
            <div className="overflow-hidden rounded-t-full rounded-b-[36px] bg-brand-strong shadow-[0_30px_54px_-32px_rgba(15,58,120,0.45)]">
              <img
                src="/images/closing-3.webp"
                alt="Ilustrasi tugboat di galangan kapal grup, Samarinda"
                width={1200}
                height={900}
                loading="lazy"
                decoding="async"
                className="h-[350px] w-full object-cover object-[center_42%] sm:h-[390px]"
              />
            </div>
            <figcaption className="mt-3 text-right font-mono text-[9px] leading-relaxed tracking-[0.08em] text-steel uppercase">
              Ilustrasi suasana · Foto: PT Syukur Bersaudara
            </figcaption>
          </figure>
        </div>

        <div className="relative mt-14 border-t border-ink/15 pt-10 lg:mt-20">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-[18%] right-[30%] hidden text-[clamp(5rem,10vw,9rem)] leading-none font-bold tracking-[-0.06em] text-brand/10 select-none lg:block"
          >
            1:1
          </span>

          <div
            role="group"
            aria-label="Ringkasan armada"
            className="relative grid gap-4 lg:grid-cols-[1fr_auto_1fr] lg:items-center lg:gap-8"
          >
            <div>
              <p className="font-mono text-[10px] font-medium tracking-[0.18em] text-steel uppercase">Tenaga</p>
              <p className="display mt-2 text-[clamp(2.4rem,5vw,4.1rem)] text-ink">Tugboat</p>
              <p className="mt-3 text-[clamp(1.5rem,2.3vw,2rem)] leading-none font-bold tracking-[-0.03em] text-brand-strong">
                {power.value.replace('x', '×')}
              </p>
              <p className="mt-1.5 text-sm text-steel">{power.note}</p>
            </div>

            <div className="relative flex h-16 items-center justify-center lg:h-28 lg:w-56">
              <svg
                aria-hidden="true"
                viewBox="0 0 224 100"
                preserveAspectRatio="none"
                className="absolute inset-0 hidden h-full w-full lg:block"
              >
                <path
                  d="M4 50 C36 8 66 92 100 50 S176 8 220 50"
                  fill="none"
                  stroke="var(--color-brand)"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  vectorEffect="non-scaling-stroke"
                />
              </svg>
              <svg aria-hidden="true" viewBox="0 0 100 64" className="absolute h-16 w-24 lg:hidden">
                <path
                  d="M50 2 C8 18 92 40 50 62"
                  fill="none"
                  stroke="var(--color-brand)"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
              </svg>
              <span className="relative z-10 inline-flex items-center rounded-full bg-brand-strong px-4 py-2 font-mono text-[11px] font-semibold tracking-[0.14em] text-white uppercase shadow-[0_10px_22px_-12px_rgba(15,58,120,0.55)]">
                {fleet.value}
              </span>
            </div>

            <div className="lg:text-right">
              <p className="font-mono text-[10px] font-medium tracking-[0.18em] text-steel uppercase">Ruang</p>
              <p className="display mt-2 text-[clamp(2.4rem,5vw,4.1rem)] text-ink">Tongkang</p>
              <p className="mt-3 text-[clamp(1.5rem,2.3vw,2rem)] leading-none font-bold tracking-[-0.03em] text-brand-strong">
                {length.value}
              </p>
              <p className="mt-1.5 text-sm text-steel">{length.note}</p>
              <p className="mt-3 text-xl leading-none font-bold tracking-[-0.03em] text-ink sm:text-2xl">
                {capacity.value}
              </p>
              <p className="mt-1.5 text-sm text-steel">{capacity.note}</p>
            </div>
          </div>
        </div>

        <p className="mt-8 max-w-[46rem] text-xs leading-relaxed text-steel">{capability.note}</p>

        <div className="mt-8">
          <WaButton template="availability" variant="primary">
            {capability.ctaLabel}
          </WaButton>
        </div>
      </div>

      <Wave tone="toDeep" />
    </section>
  )
}
