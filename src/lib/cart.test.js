import { describe, it, expect } from 'vitest'
import {
  PACK_SIZE,
  cartTotals,
  normalizeCart,
} from './cart.js'

const single = { id: 'single-8oz', name: 'Machita', size: '8 oz', price: 10 }
const packProduct = {
  id: 'pack-4',
  name: 'Machita Gift Pack',
  size: '4 × 8 oz',
  price: 35,
}

const singles = (qty) => [{ ...single, qty }]

describe('normalizeCart — auto-upgrade to 4-pack', () => {
  it('does nothing below the pack threshold', () => {
    const { items, upgraded } = normalizeCart(singles(3), packProduct)
    expect(upgraded).toBe(0)
    expect(items).toEqual(singles(3))
  })

  it('bundles exactly 4 singles into 1 pack', () => {
    const { items, upgraded } = normalizeCart(singles(4), packProduct)
    expect(upgraded).toBe(1)
    expect(items).toHaveLength(1)
    expect(items[0]).toMatchObject({ id: 'pack-4', qty: 1 })
  })

  it('leaves the remainder as singles (5 -> 1 pack + 1 single)', () => {
    const { items } = normalizeCart(singles(5), packProduct)
    const pack = items.find((i) => i.id === 'pack-4')
    const leftover = items.find((i) => i.id === 'single-8oz')
    expect(pack.qty).toBe(1)
    expect(leftover.qty).toBe(1)
  })

  it('creates multiple packs (8 -> 2 packs, no singles)', () => {
    const { items, upgraded } = normalizeCart(singles(8), packProduct)
    expect(upgraded).toBe(2)
    expect(items.find((i) => i.id === 'pack-4').qty).toBe(2)
    expect(items.find((i) => i.id === 'single-8oz')).toBeUndefined()
  })

  it('merges new packs into an existing pack line', () => {
    const cart = [{ ...packProduct, qty: 1 }, { ...single, qty: 4 }]
    const { items } = normalizeCart(cart, packProduct)
    expect(items).toHaveLength(1)
    expect(items[0].qty).toBe(2)
  })

  it('is a no-op without a pack product defined', () => {
    const { items, upgraded } = normalizeCart(singles(4), null)
    expect(upgraded).toBe(0)
    expect(items).toEqual(singles(4))
  })

  it('saves money vs buying singles', () => {
    const fourSingles = single.price * PACK_SIZE
    expect(packProduct.price).toBeLessThan(fourSingles)
  })
})

describe('cartTotals', () => {
  it('sums count and subtotal', () => {
    const items = [
      { ...single, qty: 2 },
      { ...packProduct, qty: 1 },
    ]
    expect(cartTotals(items)).toEqual({ count: 3, subtotal: 55 })
  })

  it('handles an empty cart', () => {
    expect(cartTotals([])).toEqual({ count: 0, subtotal: 0 })
  })
})
