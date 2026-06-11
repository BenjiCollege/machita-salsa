import { CURRENCY } from '../config.js'

const formatter = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: CURRENCY,
})

export function formatPrice(amount) {
  return formatter.format(amount)
}
