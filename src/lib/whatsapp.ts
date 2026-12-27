import { company, waTemplates, type WaTemplateKey } from '../data/content'

export function whatsappDigits(): string {
  return company.whatsapp.replace(/\D/g, '')
}

/** Display format for the contact section, for example +62 812-5807-0694. */
export function formattedWhatsapp(): string {
  const digits = whatsappDigits()
  if (!digits) return ''
  if (digits.startsWith('62') && digits.length > 9) {
    return `+62 ${digits.slice(2, 5)}-${digits.slice(5, 9)}-${digits.slice(9)}`
  }
  return `+${digits}`
}

/** Returns null while the WhatsApp number is still a placeholder. */
export function waLink(template: WaTemplateKey): string | null {
  const digits = whatsappDigits()
  if (digits.length < 8) return null
  return `https://wa.me/${digits}?text=${encodeURIComponent(waTemplates[template])}`
}
