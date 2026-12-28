import { ArrowDown } from 'lucide-react'
import { about } from '../data/content'
import { Wave } from '../components/Wave'

export function About() {
  const [lead, detail] = about.paragraphs

  return (
    <section id="tentang" aria-labelledby="tentang-title" className="relative overflow-hidden bg-paper text-ink">
      <div className="wrap pt-20 pb-40 lg:pt-28 lg:pb-52">
        <h2 id="tentang-title" className="display max-w-[24ch] text-[clamp(2.4rem,5.2vw,4.25rem)] text-ink">
          {about.titleLead} <span className="text-brand-strong">{about.titleAccent}</span>
        </h2>

        <div className="mt-10 grid gap-12 lg:mt-14 lg:grid-cols-12 lg:items-center lg:gap-10">
          <div className="lg:col-span-7">
            <p className="max-w-[46rem] text-[clamp(1.2rem,1.9vw,1.6rem)] leading-[1.55] font-medium tracking-[-0.015em] text-ink">
              {lead}
            </p>
            <p className="mt-6 max-w-[36rem] text-base leading-[1.75] text-steel lg:ml-[20%]">{detail}</p>

            <a
              href={about.ctaHref}
              className="mt-8 inline-flex min-h-11 items-center gap-2 rounded-full border border-ink/25 px-5 py-2.5 text-sm font-semibold text-ink transition-colors duration-200 hover:border-brand-strong hover:bg-brand-strong hover:text-white lg:ml-[20%]"
            >
              {about.ctaLabel}
              <ArrowDown size={16} strokeWidth={2} aria-hidden="true" />
            </a>
          </div>

          <div className="lg:col-span-5">
            <div className="relative mx-auto h-[360px] w-full max-w-[420px] sm:h-[400px]">
              <span aria-hidden="true" className="absolute top-0 right-[6%] bottom-[18%] w-px bg-ink/15" />
              <div className="drift-b absolute top-0 left-0 h-[92%] w-[66%] overflow-hidden rounded-t-full rounded-b-[36px] bg-brand-strong shadow-[0_34px_60px_-38px_rgba(15,58,120,0.45)]">
                <img
                  src="/images/overview.webp"
                  alt="Ilustrasi galangan kapal grup di tepi sungai, Samarinda"
                  width={1600}
                  height={900}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover object-[center_50%]"
                />
              </div>
              <div
                aria-hidden="true"
                className="duo drift-a absolute right-0 bottom-[8%] aspect-square w-[48%] overflow-hidden rounded-full border-[5px] border-paper bg-brand shadow-[0_28px_52px_-34px_rgba(15,58,120,0.5)]"
              >
                <img
                  src="/images/service-repair.webp"
                  alt=""
                  width={1280}
                  height={720}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover object-[center_55%]"
                />
              </div>
              <div className="absolute top-[6%] right-0 max-w-[32%] text-right">
                <p className="font-mono text-[9px] leading-relaxed font-semibold tracking-[0.12em] text-brand-strong uppercase">
                  Sungai Mahakam
                </p>
                <p className="mt-1 text-xs leading-snug text-ink-soft">
                  Samarinda
                  <br />
                  0°30′S
                  <br />
                  117°09′E
                </p>
              </div>
              <p className="absolute -bottom-2 right-0 font-mono text-[9px] tracking-[0.08em] text-steel uppercase">
                Ilustrasi suasana · Foto: PT Syukur Bersaudara
              </p>
            </div>
          </div>
        </div>

        <dl className="mt-16 grid gap-x-8 gap-y-5 border-t border-ink/15 pt-6 sm:grid-cols-2 lg:grid-cols-4">
          {about.facts.map((fact) => (
            <div key={fact.label}>
              <dt className="font-mono text-[10px] font-medium tracking-[0.14em] text-steel uppercase">
                {fact.label}
              </dt>
              <dd className="mt-1.5 text-base font-semibold text-ink">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <Wave tone="toMist" />
    </section>
  )
}
