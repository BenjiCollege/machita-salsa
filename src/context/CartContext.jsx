import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react'
import { useContent } from './ContentContext.jsx'

const CartContext = createContext(null)

const STORAGE_KEY = 'machita-cart-v2'

// Auto-upgrade rule: every PACK_SIZE single jars in the cart are bundled into
// one pack. These ids must match the products in data/defaultContent.js.
export const SINGLE_ID = 'single-8oz'
export const PACK_ID = 'pack-4'
export const PACK_SIZE = 4

function loadInitial() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

function lineItem(product, qty) {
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
function normalizeCart(items, packProduct) {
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

export function CartProvider({ children }) {
  const { content } = useContent()
  const [items, setItems] = useState(loadInitial)
  const [isCartOpen, setCartOpen] = useState(false)
  const [isCheckoutOpen, setCheckoutOpen] = useState(false)
  const [upgradeNotice, setUpgradeNotice] = useState(false)

  const itemsRef = useRef(items)
  const noticeTimer = useRef()

  const packProduct = content.products.find((p) => p.id === PACK_ID)
  const singleProduct = content.products.find((p) => p.id === SINGLE_ID)
  const packSavings =
    singleProduct && packProduct
      ? Math.max(0, singleProduct.price * PACK_SIZE - packProduct.price)
      : 0

  // Persist to localStorage on every change.
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
    } catch {
      /* ignore quota / private-mode errors */
    }
  }, [items])

  useEffect(() => () => clearTimeout(noticeTimer.current), [])

  const flagUpgrade = () => {
    setUpgradeNotice(true)
    clearTimeout(noticeTimer.current)
    noticeTimer.current = setTimeout(() => setUpgradeNotice(false), 7000)
  }

  // Apply a raw change, then normalize (auto-upgrade) before committing.
  const commit = (rawItems) => {
    const { items: next, upgraded } = normalizeCart(rawItems, packProduct)
    itemsRef.current = next
    setItems(next)
    if (upgraded > 0) flagUpgrade()
  }

  const addItem = (product, qty = 1) => {
    const prev = itemsRef.current
    const existing = prev.find((i) => i.id === product.id)
    const raw = existing
      ? prev.map((i) =>
          i.id === product.id ? { ...i, qty: i.qty + qty } : i,
        )
      : [...prev, lineItem(product, qty)]
    commit(raw)
    setCartOpen(true)
  }

  const setQty = (id, qty) => {
    const clamped = Math.max(1, qty)
    commit(
      itemsRef.current.map((i) => (i.id === id ? { ...i, qty: clamped } : i)),
    )
  }

  const removeItem = (id) => {
    const next = itemsRef.current.filter((i) => i.id !== id)
    itemsRef.current = next
    setItems(next)
  }

  const clearCart = () => {
    itemsRef.current = []
    setItems([])
  }

  const { count, subtotal } = useMemo(() => {
    return items.reduce(
      (acc, i) => {
        acc.count += i.qty
        acc.subtotal += i.qty * i.price
        return acc
      },
      { count: 0, subtotal: 0 },
    )
  }, [items])

  const value = {
    items,
    count,
    subtotal,
    addItem,
    setQty,
    removeItem,
    clearCart,
    upgradeNotice,
    packSavings,
    dismissUpgradeNotice: () => setUpgradeNotice(false),
    isCartOpen,
    openCart: () => setCartOpen(true),
    closeCart: () => setCartOpen(false),
    isCheckoutOpen,
    openCheckout: () => {
      setCartOpen(false)
      setCheckoutOpen(true)
    },
    closeCheckout: () => setCheckoutOpen(false),
  }

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used within a CartProvider')
  return ctx
}
