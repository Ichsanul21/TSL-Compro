import { ArrowUpRight } from 'lucide-react'
import { group } from '../data/content'
import { Wave } from '../components/Wave'

export function Grup() {
  return (
    <section id="grup" aria-labelledby="grup-title" className="relative overflow-hidden bg-paper text-ink">
      <div className="wrap pt-20 pb-40 lg:pt-28 lg:pb-52">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-10">
          <div className="lg:col-span-6">
            <h2 id="grup-title" className="display max-w-[17ch] text-[clamp(2.4rem,5.2vw,4.25rem)] text-ink">
              {group.titleLead} <span className="text-brand-strong">{group.titleAccent}</span>
            </h2>

            <div className="mt-6 max-w-[36rem] lg:mt-7">
              {group.paragraphs.map((paragraph, index) => (
                <p
                  key={paragraph}
                  className={`text-base leading-[1.75] sm:text-lg ${
                    index === 0 ? 'text-ink' : 'mt-5 text-steel'
                  }`}
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <a
              href={group.linkHref}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-flex min-h-11 items-center gap-2 rounded-full border border-ink/25 px-5 py-2.5 text-sm font-semibold text-ink transition-colors duration-200 hover:border-brand-strong hover:bg-brand-strong hover:text-white"
            >
              {group.linkLabel}
              <ArrowUpRight size={16} strokeWidth={2} aria-hidden="true" />
            </a>
          </div>

          <div className="lg:col-span-6">
            <div role="group" aria-label="Struktur grup" className="relative mx-auto aspect-square w-full max-w-[430px] lg:max-w-[410px]">
              <svg viewBox="0 0 440 440" aria-hidden="true" className="orbit-drift absolute inset-0 h-full w-full">
                <circle
                  cx="220"
                  cy="220"
                  r="204"
                  fill="none"
                  stroke="var(--color-line)"
                  strokeWidth="1.5"
                  strokeDasharray="2 7"
                />
                <ellipse
                  cx="220"
                  cy="220"
                  rx="204"
                  ry="118"
                  fill="none"
                  stroke="var(--color-brand)"
                  strokeWidth="1.8"
                  transform="rotate(-24 220 220)"
                />
                <ellipse
                  cx="220"
                  cy="220"
                  rx="150"
                  ry="204"
                  fill="none"
                  stroke="var(--color-brand-soft-2)"
                  strokeWidth="1.4"
                  transform="rotate(26 220 220)"
                />
                <circle cx="388" cy="128" r="6" fill="var(--color-brand)" />
                <circle cx="62" cy="312" r="4.5" fill="var(--color-brand-strong)" />
              </svg>

              <div
                aria-hidden="true"
                className="duo absolute top-1/2 left-1/2 h-[42%] w-[42%] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-full border-[5px] border-paper bg-brand shadow-[0_30px_60px_-30px_rgba(15,58,120,0.55)]"
              >
                <img
                  src="/images/service-docking.webp"
                  alt=""
                  width={1400}
                  height={788}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover object-[center_45%]"
                />
              </div>

              <span className="absolute top-[66%] left-1/2 z-10 -translate-x-1/2 rounded-full bg-paper px-4 py-1.5 text-xs font-bold tracking-[-0.02em] whitespace-nowrap text-brand-strong shadow-[0_10px_24px_-16px_rgba(15,58,120,0.45)]">
                TSL · Samarinda
              </span>

              <div className="absolute top-0 right-0 max-w-[46%] text-right">
                <p className="font-mono text-[9px] font-medium tracking-[0.16em] text-steel uppercase">Galangan kapal</p>
                <p className="mt-1 text-sm leading-snug font-bold text-ink sm:text-base">PT Syukur Bersaudara</p>
                <p className="text-xs text-steel">Sejak 2002</p>
              </div>

              <div className="absolute bottom-0 left-0 max-w-[46%]">
                <p className="font-mono text-[9px] font-medium tracking-[0.16em] text-steel uppercase">Afiliasi pelayaran</p>
                <p className="mt-1 text-sm leading-snug font-bold text-ink sm:text-base">PT Bunga Teratai</p>
              </div>

              <div className="absolute right-0 bottom-0 max-w-[46%] text-right">
                <p className="font-mono text-[9px] font-medium tracking-[0.16em] text-steel uppercase">Komisaris</p>
                <p className="mt-1 text-sm leading-snug font-bold text-ink sm:text-base">PT Tata Armada Bersama</p>
                <p className="text-xs text-steel">Pelayaran</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Wave tone="toBlush" />
    </section>
  )
}
