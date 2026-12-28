import { ArrowUpRight } from 'lucide-react'
import { company, footer, group, navigation } from '../data/content'

export function Footer() {
  return (
    <footer className="tone-dark bg-[linear-gradient(180deg,#1b4d8f_0%,#0f2e5c_100%)] text-white">
      <div className="wrap py-10 lg:py-12">
        <div className="grid gap-9 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-6">
            <a href="#top" className="inline-flex min-h-11 items-center" aria-label={`${company.name}, kembali ke atas`}>
              <span className="inline-flex items-center rounded-2xl bg-paper px-4 py-3 shadow-[0_16px_32px_-22px_rgba(0,0,0,0.5)]">
                <img
                  src="/logo-tsl.png"
                  alt=""
                  width={600}
                  height={482}
                  className="h-[76px] w-auto"
                />
              </span>
            </a>
            <p className="mt-4 text-sm font-semibold text-white">{company.name}</p>
            <p className="mt-1 max-w-[22rem] text-sm leading-relaxed text-white/90">{company.address}</p>
          </div>

          <nav aria-label="Navigasi footer" className="lg:col-span-3">
            <h2 className="font-mono text-[10px] font-medium tracking-[0.16em] text-white/85 uppercase">Navigasi</h2>
            <ul className="mt-2 flex flex-col">
              {navigation.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    className="inline-flex min-h-11 min-w-11 items-center text-sm font-medium text-white/90 transition-colors duration-200 hover:text-white"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-3">
            <h2 className="font-mono text-[10px] font-medium tracking-[0.16em] text-white/85 uppercase">Afiliasi</h2>
            <a
              href={group.linkHref}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-white/90 transition-colors duration-200 hover:text-white"
            >
              {footer.groupLinkLabel}
              <ArrowUpRight size={15} strokeWidth={2} aria-hidden="true" />
            </a>
            <p className="mt-2 max-w-[18rem] text-xs leading-relaxed text-white/85">{footer.affiliationNote}</p>
          </div>
        </div>

        <div className="mt-9 flex flex-col gap-2 border-t border-white/25 pt-5 text-xs text-white/85 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {company.name}
          </p>
          <p>Samarinda, Kalimantan Timur</p>
        </div>
      </div>
    </footer>
  )
}
