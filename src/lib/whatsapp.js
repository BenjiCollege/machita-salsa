import { translations } from '../i18n/translations.js'
import { formatPrice } from './format.js'

// Build a wa.me link with a fully encoded text message.
export function buildWhatsAppUrl(phoneNumber, text) {
  return `https://wa.me/${phoneNumber}?text=${encodeURIComponent(text)}`
}

// Quick single-product order (used by the per-card WhatsApp button).
export function buildQuickOrderMessage(product, qty, lang) {
  const o = translations[lang].order
  return [
    o.greeting,
    '',
    o.quickIntro,
    `• ${product.name} (${product.size}) × ${qty} — ${formatPrice(
      product.price * qty,
    )}`,
    '',
    o.quickAvailable,
  ].join('\n')
}

// Full cart + customer details order summary. `markdown: true` uses WhatsApp
// *bold* markers; plain text is used for the email body.
export function buildOrderMessage(
  { items, subtotal, customer, fulfillment, lang },
  { markdown = true } = {},
) {
  const o = translations[lang].order
  const b = (s) => (markdown ? `*${s}*` : s)

  const lines = [o.greeting, '', o.intro, '']

  items.forEach((i) => {
    lines.push(
      `• ${i.name} (${i.size}) × ${i.qty} — ${formatPrice(i.price * i.qty)}`,
    )
  })

  lines.push('', b(`${o.subtotal}: ${formatPrice(subtotal)}`), '')
  lines.push('— — —')
  lines.push(
    `${b(o.fulfillment + ':')} ${
      fulfillment === 'pickup' ? o.pickupOpt : o.deliveryOpt
    }`,
  )
  lines.push(`${b(o.name + ':')} ${customer.name}`)
  lines.push(`${b(o.phone + ':')} ${customer.phone}`)

  if (fulfillment === 'delivery') {
    lines.push(`${b(o.address + ':')} ${customer.address}`)
  }
  if (customer.time) {
    lines.push(`${b(o.time + ':')} ${customer.time}`)
  }
  if (customer.notes) {
    lines.push(`${b(o.notes + ':')} ${customer.notes}`)
  }

  lines.push('', o.thanks)
  return lines.join('\n')
}
