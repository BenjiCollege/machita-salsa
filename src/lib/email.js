import { translations } from '../i18n/translations.js'
import { buildOrderMessage } from './whatsapp.js'

// Build a mailto: link carrying the full order summary. Opens the customer's
// mail app with everything pre-filled — no backend required.
export function buildOrderMailto(email, order) {
  const subject = `${translations[order.lang].order.emailSubject} — ${order.customer.name}`
  const body = buildOrderMessage(order, { markdown: false })
  return `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}
