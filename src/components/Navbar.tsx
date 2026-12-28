import { useEffect, useRef, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { company, navigation } from '../data/content'
import { WaButton } from './WaButton'

export function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const buttonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false)
        buttonRef.current?.focus()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open])

  const close = () => setOpen(false)

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        data-navbar
        className={`mx-auto flex items-center justify-between gap-4 rounded-full bg-paper transition-all duration-300 ease-out ${
          scrolled
            ? 'mt-3 h-16 w-[calc(100%-2rem)] max-w-[1180px] px-4 shadow-[var(--shadow-strong)] sm:px-6'
            : 'mt-3 h-16 w-[calc(100%-2rem)] max-w-[1280px] px-4 shadow-[var(--shadow-soft)] sm:mt-4 sm:h-[72px] sm:px-6'
        }`}
      >
        <a href="#top" className="flex min-h-11 min-w-11 shrink-0 items-center gap-2.5" aria-label={`${company.name}, kembali ke atas`}>
          <img
            src="/logo-tsl-mark.png"
            alt=""
            width={400}
            height={284}
            className="h-10 w-auto shrink-0 sm:h-11"
          />
          <span className="hidden flex-col leading-none sm:flex">
            <span className="text-[14px] leading-tight font-bold tracking-[-0.02em] text-ink lg:text-[15px]">
              {company.name}
            </span>
            <span className="mt-1 font-mono text-[8px] font-medium tracking-[0.14em] text-ink-soft uppercase">
              Samarinda · Pelayaran
            </span>
          </span>
        </a>

        <nav aria-label="Navigasi utama" className="hidden items-center gap-0.5 lg:flex">
          {navigation.map((item) => (
            <a key={item.id} href={item.href} className="nav-link">
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <div className="hidden lg:block">
            <WaButton template="general" variant="primary" className="px-5 py-2 text-[13px]">
              Minta penawaran
            </WaButton>
          </div>
          <button
            ref={buttonRef}
            type="button"
            aria-controls="mobile-menu"
            aria-expanded={open}
            aria-label={open ? 'Tutup menu' : 'Buka menu'}
            onClick={() => setOpen((value) => !value)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line text-ink transition-colors hover:bg-brand-soft-2 lg:hidden"
          >
            {open ? <X aria-hidden="true" size={20} /> : <Menu aria-hidden="true" size={20} />}
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        hidden={!open}
        className="absolute top-full right-4 left-4 mx-auto mt-2 max-w-[1180px] rounded-[1.75rem] bg-paper p-3 shadow-[var(--shadow-strong)] lg:hidden"
      >
        <nav aria-label="Navigasi seluler" className="px-1 py-1">
          <ul className="flex flex-col gap-1">
            {navigation.map((item) => (
              <li key={item.id}>
                <a
                  href={item.href}
                  onClick={close}
                  className="flex min-h-12 items-center rounded-2xl px-4 text-base font-medium text-ink transition-colors hover:bg-brand-soft-2 hover:text-ink"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="pt-4">
            <WaButton template="general" variant="primary" className="w-full">
              Minta penawaran
            </WaButton>
          </div>
        </nav>
      </div>
    </header>
  )
}
