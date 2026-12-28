import { useState } from 'react'
import { ArrowUpRight, ChevronDown } from 'lucide-react'
import { company, contact, type WaTemplateKey } from '../data/content'
import { formattedWhatsapp, waLink } from '../lib/whatsapp'
import { Wave } from '../components/Wave'

type Need = (typeof contact.options)[number]['value']

export function Kontak() {
  const [need, setNeed] = useState<Need>('availability')
  const selected = contact.options.find((option) => option.value === need) ?? contact.options[0]
  const selectedHref = waLink(need as WaTemplateKey)
  const generalHref = waLink('general')
  const whatsappNumber = formattedWhatsapp()

  return (
    <section id="kontak" aria-labelledby="kontak-title" className="relative overflow-hidden bg-blush text-ink">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 -right-24 h-[360px] w-[360px] rounded-full border-[52px] border-brand/10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[6%] bottom-[22%] hidden h-24 w-24 items-center justify-center rounded-full border border-dashed border-brand/40 xl:flex"
      >
        <span className="display text-lg leading-none text-brand/60">TSL</span>
      </div>

      <div className="wrap relative z-10 grid gap-12 pt-20 pb-40 lg:grid-cols-12 lg:gap-10 lg:pt-28 lg:pb-52">
        <div className="lg:col-span-7">
          <h2 id="kontak-title" className="display max-w-[18ch] text-[clamp(2.4rem,5.2vw,4.25rem)] text-ink">
            {contact.titleLead} <span className="text-brand-strong">{contact.titleAccent}</span>
          </h2>
          <p className="mt-5 max-w-[36rem] text-base leading-relaxed text-ink-soft">{contact.intro}</p>

          <div className="mt-10 max-w-[38rem]">
            <label
              htmlFor="kebutuhan"
              className="font-mono text-[10px] font-semibold tracking-[0.16em] text-brand-strong uppercase"
            >
              {contact.selectLabel}
            </label>

            <div className="relative mt-2 border-b-2 border-ink/25 transition-colors duration-200 focus-within:border-brand-strong">
              <select
                id="kebutuhan"
                value={need}
                onChange={(event) => setNeed(event.target.value as Need)}
                className="w-full cursor-pointer appearance-none bg-transparent py-3 pr-10 text-xl leading-snug font-semibold text-ink sm:text-2xl"
              >
                {contact.options.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
              <ChevronDown
                size={20}
                strokeWidth={2}
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 right-1 -translate-y-1/2 text-ink"
              />
            </div>
            <p className="mt-4 min-h-[3.5rem] max-w-[34rem] text-base leading-relaxed text-ink-soft">
              {selected.description}
            </p>

            <div className="mt-5">
              {selectedHref ? (
                <a
                  href={selectedHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-brand-strong bg-brand-strong px-6 py-3 text-center text-sm font-semibold text-white transition-colors duration-200 hover:border-brand-dark hover:bg-brand-dark"
                >
                  {selected.cta}
                  <ArrowUpRight size={16} strokeWidth={2.2} aria-hidden="true" />
                </a>
              ) : (
                <span
                  role="note"
                  className="inline-flex min-h-11 flex-wrap items-center justify-center gap-x-2 gap-y-0.5 rounded-full border border-dashed border-steel/60 px-5 py-2.5 text-sm font-semibold text-steel"
                >
                  {selected.cta}
                  <span className="text-[11px] font-medium">WhatsApp belum diisi</span>
                </span>
              )}
            </div>

          </div>
        </div>

        <aside className="lg:col-span-5 lg:pt-3" aria-label="Alamat dan kanal kontak">
          <div className="border-t-2 border-brand-strong/25 pt-5">
            <h3 className="font-mono text-[10px] font-medium tracking-[0.16em] text-steel uppercase">
              {contact.channels.officeLabel}
            </h3>
            <p className="mt-3 max-w-[22rem] text-2xl leading-snug font-bold tracking-[-0.025em] text-ink">
              {company.address}
            </p>
            <a
              href={company.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-brand-strong underline decoration-brand-strong/40 underline-offset-4 transition-colors hover:text-brand-dark hover:decoration-brand-dark"
            >
              {contact.channels.mapsLabel}
              <ArrowUpRight size={15} strokeWidth={2} aria-hidden="true" />
            </a>

            <div className="my-6 h-px bg-brand-strong/15" />

            <h3 className="font-mono text-[10px] font-medium tracking-[0.16em] text-steel uppercase">
              {contact.channels.whatsappLabel}
            </h3>
            {generalHref ? (
              <a
                href={generalHref}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex min-h-11 items-center text-[clamp(1.4rem,2.2vw,1.75rem)] font-bold tracking-[-0.03em] text-brand-strong underline decoration-brand-strong/40 underline-offset-[6px] transition-colors hover:text-brand-dark hover:decoration-brand-dark"
              >
                {whatsappNumber}
              </a>
            ) : (
              <p className="mt-3 text-sm text-steel">Nomor belum diisi</p>
            )}

            {company.email ? (
              <>
                <div className="my-6 h-px bg-brand-strong/15" />
                <h3 className="font-mono text-[10px] font-medium tracking-[0.16em] text-steel uppercase">
                  {contact.channels.emailLabel}
                </h3>
                <a
                  href={`mailto:${company.email}`}
                  className="mt-3 inline-flex min-h-11 items-center text-base font-semibold text-brand-strong underline decoration-brand-strong/40 underline-offset-4"
                >
                  {company.email}
                </a>
              </>
            ) : null}

            <div className="my-6 h-px bg-brand-strong/15" />
            <p className="text-sm leading-relaxed text-ink-soft">
              Pilih kebutuhan pada bagian ini. Periksa pesan sebelum mengirim. Nomor ini juga dapat digunakan untuk
              pertanyaan umum.
            </p>
          </div>
        </aside>
      </div>

      <Wave tone="toFooter" />
    </section>
  )
}
