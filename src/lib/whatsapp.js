import { SELLER_PHONE_NUMBER } from '../config.js'
import { formatPrice } from './format.js'

// Build a wa.me link with a fully encoded text message.
export function buildWhatsAppUrl(text) {
  return `https://wa.me/${SELLER_PHONE_NUMBER}?text=${encodeURIComponent(text)}`
}

// Quick single-product order (used by the per-card WhatsApp button).
export function buildQuickOrderMessage(product, qty = 1) {
  return [
    '¡Hola Machita! 🌶️',
    '',
    'I would like to order:',
    `• ${product.name} (${product.size}) × ${qty} — ${formatPrice(
      product.price * qty,
    )}`,
    '',
    'Is this available for local delivery / pickup?',
  ].join('\n')
}

// Full cart + customer details order summary.
export function buildOrderMessage({ items, subtotal, customer, fulfillment }) {
  const lines = ['¡Hola Machita! 🌶️', '', 'I would like to place an order:', '']

  items.forEach((i) => {
    lines.push(
      `• ${i.name} (${i.size}) × ${i.qty} — ${formatPrice(i.price * i.qty)}`,
    )
  })

  lines.push('', `*Subtotal: ${formatPrice(subtotal)}*`, '')
  lines.push('— — —')
  lines.push(
    `*Fulfillment:* ${fulfillment === 'pickup' ? 'Pickup' : 'Delivery / drop-off'}`,
  )
  lines.push(`*Name:* ${customer.name}`)
  lines.push(`*Phone:* ${customer.phone}`)

  if (fulfillment === 'delivery') {
    lines.push(`*Address:* ${customer.address}`)
  }
  if (customer.time) {
    lines.push(`*Preferred time:* ${customer.time}`)
  }
  if (customer.notes) {
    lines.push(`*Notes:* ${customer.notes}`)
  }

  lines.push('', '¡Gracias! 🔥')
  return lines.join('\n')
}
