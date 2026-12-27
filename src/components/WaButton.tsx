import type { ReactNode } from 'react'
import type { WaTemplateKey } from '../data/content'
import { waLink } from '../lib/whatsapp'

type WaButtonProps = {
  template: WaTemplateKey
  children: ReactNode
  variant?: 'primary' | 'white' | 'on-dark' | 'ink' | 'outline-ink'
  className?: string
}

const variantClass = {
  primary: 'border border-brand-strong bg-brand-strong text-white hover:border-brand-dark hover:bg-brand-dark',
  white: 'border border-white bg-white text-brand-strong hover:border-white/70 hover:bg-transparent hover:text-white',
  'on-dark': 'border border-white/70 bg-transparent text-white hover:border-white hover:bg-white hover:text-brand-strong',
  ink: 'border border-ink bg-ink text-white hover:border-brand-strong hover:bg-brand-strong',
  'outline-ink': 'border border-ink/25 bg-transparent text-ink hover:border-brand-strong hover:bg-brand-strong hover:text-white',
} as const

export function WaButton({ template, children, variant = 'primary', className = '' }: WaButtonProps) {
  const href = waLink(template)

  if (!href) {
    return (
      <span
        role="note"
        className={`inline-flex min-h-12 flex-wrap items-center justify-center gap-x-2 gap-y-0.5 rounded-full border border-dashed border-current/50 px-6 py-3 text-center text-sm font-semibold opacity-80 ${className}`}
      >
        <span>{children}</span>
        <span className="font-mono text-[10px] font-medium tracking-[0.12em] uppercase">WhatsApp belum diisi</span>
      </span>
    )
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 py-3 text-center text-sm font-semibold transition-colors duration-200 ${variantClass[variant]} ${className}`}
    >
      {children}
    </a>
  )
}
