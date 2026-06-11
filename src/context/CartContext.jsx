import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  useState,
} from 'react'

const CartContext = createContext(null)

const STORAGE_KEY = 'machita-cart-v1'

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

function reducer(state, action) {
  switch (action.type) {
    case 'ADD': {
      const { product, qty } = action
      const existing = state.find((i) => i.id === product.id)
      if (existing) {
        return state.map((i) =>
          i.id === product.id ? { ...i, qty: i.qty + qty } : i,
        )
      }
      return [
        ...state,
        {
          id: product.id,
          name: product.name,
          size: product.size,
          price: product.price,
          stripePriceId: product.stripePriceId,
          qty,
        },
      ]
    }
    case 'SET_QTY': {
      const qty = Math.max(1, action.qty)
      return state.map((i) => (i.id === action.id ? { ...i, qty } : i))
    }
    case 'REMOVE':
      return state.filter((i) => i.id !== action.id)
    case 'CLEAR':
      return []
    default:
      return state
  }
}

export function CartProvider({ children }) {
  const [items, dispatch] = useReducer(reducer, undefined, loadInitial)
  const [isCartOpen, setCartOpen] = useState(false)
  const [isCheckoutOpen, setCheckoutOpen] = useState(false)

  // Persist to localStorage on every change.
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
    } catch {
      /* ignore quota / private-mode errors */
    }
  }, [items])

  const addItem = (product, qty = 1) => {
    dispatch({ type: 'ADD', product, qty })
    setCartOpen(true)
  }
  const setQty = (id, qty) => dispatch({ type: 'SET_QTY', id, qty })
  const removeItem = (id) => dispatch({ type: 'REMOVE', id })
  const clearCart = () => dispatch({ type: 'CLEAR' })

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
