import { hero } from '../data/content'
import { WaButton } from '../components/WaButton'
import { Wave } from '../components/Wave'

const stats = hero.stats
const fleet = stats[0]
const power = stats[1]
const length = stats[2]
const capacity = stats[3]

export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="relative overflow-hidden bg-paper text-ink">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 right-[-12%] hidden h-[560px] w-[560px] rounded-full border-[64px] border-blush lg:block"
      />

      <div
        aria-hidden="true"
        className="absolute top-1/2 left-4 z-10 hidden -translate-y-1/2 flex-col items-center gap-3 xl:flex"
      >
        <span className="h-16 w-px bg-brand" />
        <span className="font-mono text-[10px] font-medium tracking-[0.24em] text-ink/60 uppercase [writing-mode:vertical-rl]">
          Samarinda · Mahakam
        </span>
        <span className="h-16 w-px bg-brand" />
      </div>

      <div className="wrap relative z-10 grid gap-10 pt-28 pb-36 lg:min-h-[100svh] lg:grid-cols-12 lg:items-center lg:gap-6 lg:pt-28 lg:pb-40">
        <div className="flex flex-col lg:col-span-5 lg:pl-6 xl:pl-10">
          <h1
            id="hero-title"
            aria-label={`${hero.titleLead} ${hero.titleAccent}`}
            className="display max-w-[12ch] text-[clamp(2.9rem,5vw,4.5rem)] text-ink"
          >
            {hero.titleLead}{' '}
            <br />
            <span className="text-brand-strong">{hero.titleAccent}</span>
          </h1>

          <p className="mt-6 max-w-[31rem] text-lg leading-relaxed text-ink-soft">{hero.subtitle}</p>

          <div className="mt-7 flex flex-wrap gap-3">
            <WaButton template="availability" variant="primary">
              {hero.ctaPrimary}
            </WaButton>
            <a
              href={hero.ctaSecondaryHref}
              className="inline-flex min-h-12 items-center justify-center rounded-full border border-ink/25 px-6 py-3 text-sm font-semibold text-ink transition-colors duration-200 hover:border-brand-strong hover:bg-brand-strong hover:text-white"
            >
              {hero.ctaSecondary}
            </a>
          </div>

          <p className="mt-5 max-w-[31rem] text-sm leading-relaxed text-steel">{hero.note}</p>

          <dl className="mt-8 grid max-w-[32rem] grid-cols-2 gap-x-6 gap-y-4 border-t border-ink/15 pt-5 lg:hidden">
            {stats.map((stat) => (
              <div key={stat.label}>
                <dt className="font-mono text-[10px] font-medium tracking-[0.12em] text-steel uppercase">
                  {stat.label}
                </dt>
                <dd className="mt-1 text-lg leading-none font-bold tracking-[-0.025em] whitespace-nowrap text-ink">
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>
          <p className="mt-3 text-xs text-steel lg:hidden">{hero.estimateNote}</p>
        </div>

        <div className="lg:col-span-7">
          <div className="relative mx-auto h-[400px] w-full max-w-[600px] sm:h-[480px] lg:h-[560px] lg:max-w-none">
          {/* Giant ghost coordinate behind the photo circles */}
          <span
            aria-hidden="true"
            className="ghost-shift pointer-events-none absolute -top-2 right-[2%] z-0 text-[clamp(7rem,16vw,13.5rem)] leading-none font-bold tracking-[-0.07em] text-brand/10 select-none"
          >
            117°
          </span>

          {/* Thin vertical hairlines */}
          <span aria-hidden="true" className="absolute top-0 bottom-0 left-[55%] z-0 w-px bg-ink/15" />
          <span aria-hidden="true" className="absolute top-[18%] bottom-[24%] left-[82%] z-0 w-px bg-ink/12" />

          {/* Circle A: natural colour, tugboat on the water */}
          <div className="drift-a absolute top-[7%] left-[1%] z-10 aspect-square w-[54%] overflow-hidden rounded-full border border-ink/10 bg-mist shadow-[0_36px_70px_-46px_rgba(18,44,86,0.38)]">
            <img
              src="/images/hero.webp"
              alt={hero.photoAlt}
              width={1152}
              height={864}
              fetchPriority="high"
              decoding="async"
              className="hero-photo h-full w-full object-cover object-[center_55%]"
            />
          </div>

          {/* Circle B: red duotone, barge on the dock */}
          <div
            aria-hidden="true"
            className="duo drift-b absolute top-[1%] right-[3%] z-20 aspect-square w-[44%] overflow-hidden rounded-full border-[6px] border-paper bg-brand shadow-[0_34px_60px_-40px_rgba(15,58,120,0.5)]"
          >
            <img
              src="/images/closing-1.webp"
              alt=""
              width={1200}
              height={675}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover object-[center_58%]"
            />
          </div>

          {/* Circle C: deep red duotone, tugboat bow in the yard */}
          <div
            aria-hidden="true"
            className="duo drift-c absolute right-[20%] bottom-[1%] z-30 aspect-square w-[33%] overflow-hidden rounded-full border-[5px] border-paper bg-brand-strong shadow-[0_28px_54px_-38px_rgba(15,58,120,0.45)]"
          >
            <img
              src="/images/closing-3.webp"
              alt=""
              width={1200}
              height={900}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover object-[center_42%]"
            />
          </div>

          {/* Rotating round badge */}
          <div
            aria-hidden="true"
            className="absolute top-[54%] left-[47%] z-40 flex h-24 w-24 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-paper shadow-[0_18px_36px_-18px_rgba(15,58,120,0.45)] sm:h-28 sm:w-28"
          >
            <span className="badge-ring absolute inset-1.5 rounded-full border border-dashed border-brand" />
            <span className="flex flex-col items-center leading-none">
              <span className="text-xl font-bold tracking-[-0.04em] text-brand-strong sm:text-2xl">{fleet.value}</span>
              <span className="mt-1.5 font-mono text-[8px] font-medium tracking-[0.14em] text-steel uppercase">
                Tug + barge
              </span>
            </span>
          </div>

          {/* Poster captions, desktop only */}
          <div className="absolute top-[58%] right-0 hidden w-[18%] lg:block">
            <p className="font-mono text-[9px] leading-relaxed font-semibold tracking-[0.12em] text-brand-strong uppercase">
              Sungai Mahakam
            </p>
            <p className="mt-1 text-xs leading-snug text-ink-soft">
              Samarinda
              <br />
              0°30′S 117°09′E
            </p>
          </div>

          <div className="absolute bottom-0 left-0 hidden max-w-[17rem] lg:block">
            <p className="font-mono text-[9px] font-semibold tracking-[0.14em] text-brand-strong uppercase">
              Armada · satu set
            </p>
            <p className="mt-1 text-sm leading-snug font-semibold text-ink">
              {power.value} · {length.value}
            </p>
            <p className="text-sm leading-snug font-semibold text-ink">{capacity.value} kapasitas angkut*</p>
            <p className="mt-1 text-[9px] leading-relaxed text-steel">{hero.estimateNote}</p>
          </div>

          </div>
          <p className="mt-2 hidden text-right font-mono text-[9px] font-medium tracking-[0.08em] text-steel uppercase lg:block">
            Ilustrasi suasana · Foto: PT Syukur Bersaudara
          </p>
        </div>

        <p className="text-center font-mono text-[10px] leading-relaxed tracking-[0.08em] text-steel uppercase lg:hidden">
          {hero.photoCaption} {hero.photoCredit}
        </p>
      </div>

      <Wave tone="toPaper" />
    </section>
  )
}
