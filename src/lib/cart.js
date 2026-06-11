// Pure cart logic — kept dependency-free so it can be unit-tested in isolation.

// Auto-upgrade rule: every PACK_SIZE single jars are bundled into one pack.
// These ids must match the products in data/defaultContent.js.
export const SINGLE_ID = 'single-8oz'
export const PACK_ID = 'pack-4'
export const PACK_SIZE = 4

export function lineItem(product, qty) {
  return {
    id: product.id,
    name: product.name,
    size: product.size,
    price: product.price,
    qty,
  }
}

// Fold every PACK_SIZE single jars into a pack. Returns the new items array
// plus how many packs were created this pass (0 = nothing changed).
export function normalizeCart(items, packProduct) {
  if (!packProduct) return { items, upgraded: 0 }
  const single = items.find((i) => i.id === SINGLE_ID)
  if (!single || single.qty < PACK_SIZE) return { items, upgraded: 0 }

  const newPacks = Math.floor(single.qty / PACK_SIZE)
  const remaining = single.qty % PACK_SIZE

  let next = items
    .map((i) => (i.id === SINGLE_ID ? { ...i, qty: remaining } : i))
    .filter((i) => i.qty > 0)

  const existingPack = next.find((i) => i.id === PACK_ID)
  if (existingPack) {
    next = next.map((i) =>
      i.id === PACK_ID ? { ...i, qty: i.qty + newPacks } : i,
    )
  } else {
    next = [...next, lineItem(packProduct, newPacks)]
  }
  return { items: next, upgraded: newPacks }
}

// Sum line items into { count, subtotal }.
export function cartTotals(items) {
  return items.reduce(
    (acc, i) => {
      acc.count += i.qty
      acc.subtotal += i.qty * i.price
      return acc
    },
    { count: 0, subtotal: 0 },
  )
}
