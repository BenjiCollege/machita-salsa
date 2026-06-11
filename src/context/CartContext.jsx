import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react'
import { useContent } from './ContentContext.jsx'
import {
  PACK_ID,
  PACK_SIZE,
  SINGLE_ID,
  cartTotals,
  lineItem,
  normalizeCart,
} from '../lib/cart.js'

const CartContext = createContext(null)

const STORAGE_KEY = 'machita-cart-v2'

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

  const { count, subtotal } = useMemo(() => cartTotals(items), [items])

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
