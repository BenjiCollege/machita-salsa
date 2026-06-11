import { describe, it, expect } from 'vitest'
import {
  buildWhatsAppUrl,
  buildOrderMessage,
  buildQuickOrderMessage,
} from './whatsapp.js'

const items = [
  { id: 'single-8oz', name: 'Machita', size: '8 oz', price: 10, qty: 1 },
  { id: 'pack-4', name: 'Machita Gift Pack', size: '4 × 8 oz', price: 35, qty: 1 },
]
const customer = {
  name: 'Maria Lopez',
  phone: '9566244141',
  address: '123 Calle Fuego',
  time: 'Saturday 2pm',
  notes: 'Ring the bell',
}

describe('buildWhatsAppUrl', () => {
  it('builds a wa.me link with encoded text', () => {
    const url = buildWhatsAppUrl('19566244141', 'hola amigo')
    expect(url).toBe('https://wa.me/19566244141?text=hola%20amigo')
  })
})

describe('buildOrderMessage', () => {
  const order = { items, subtotal: 45, customer, fulfillment: 'delivery', lang: 'en' }

  it('includes every customer + product detail (EN)', () => {
    const msg = buildOrderMessage(order)
    expect(msg).toContain('Maria Lopez')
    expect(msg).toContain('9566244141')
    expect(msg).toContain('123 Calle Fuego')
    expect(msg).toContain('Saturday 2pm')
    expect(msg).toContain('Ring the bell')
    expect(msg).toContain('Machita Gift Pack')
    expect(msg).toContain('$45.00')
  })

  it('localizes the order in Spanish', () => {
    const msg = buildOrderMessage({ ...order, lang: 'es' })
    expect(msg).toContain('Quiero hacer un pedido')
    expect(msg).toContain('Entrega a domicilio')
  })

  it('omits the address for pickup orders', () => {
    const msg = buildOrderMessage({ ...order, fulfillment: 'pickup' })
    expect(msg).not.toContain('123 Calle Fuego')
    expect(msg).toContain('Pickup')
  })

  it('uses plain text (no markdown) when requested for email', () => {
    const msg = buildOrderMessage(order, { markdown: false })
    expect(msg).not.toContain('*')
  })
})

describe('buildQuickOrderMessage', () => {
  it('summarizes a single product with quantity', () => {
    const msg = buildQuickOrderMessage(items[0], 2, 'en')
    expect(msg).toContain('Machita (8 oz) × 2')
    expect(msg).toContain('$20.00')
  })
})
