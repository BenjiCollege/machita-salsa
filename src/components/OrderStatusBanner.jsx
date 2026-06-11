import { useEffect, useState } from 'react'
import { useCart } from '../context/CartContext.jsx'

// Handles the redirect back from Stripe Checkout.
// The serverless function sets success_url to /?checkout=success and
// cancel_url to /?checkout=cancelled — this banner reads the param, clears
// the cart on success, and cleans the URL.
export default function OrderStatusBanner() {
  const { clearCart } = useCart()
  const [status, setStatus] = useState(null)

  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const s = params.get('checkout')
    if (!s) return
    if (s === 'success') {
      clearCart()
      setStatus('success')
    } else if (s === 'cancelled') {
      setStatus('cancelled')
    }
    window.history.replaceState({}, '', window.location.pathname)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  if (!status) return null

  const success = status === 'success'

  return (
    <div className="fixed inset-x-0 top-20 z-50 flex justify-center px-4">
      <div
        role="status"
        className={`card flex max-w-lg items-start gap-3 px-5 py-4 shadow-2xl ${
          success ? 'border-gold/40' : 'border-chile/40'
        }`}
      >
        <span className="text-2xl" aria-hidden>
          {success ? '🔥' : '🌶️'}
        </span>
        <div className="flex-1">
          <p className="font-display text-lg font-bold text-gold">
            {success ? '¡Gracias! Order received.' : 'Checkout cancelled'}
          </p>
          <p className="mt-0.5 text-sm text-cream-dim">
            {success
              ? 'Your payment went through. We’ll reach out shortly to confirm your drop-off or pickup details.'
              : 'No payment was made. Your cart is saved — you can also order via WhatsApp.'}
          </p>
        </div>
        <button
          type="button"
          onClick={() => setStatus(null)}
          className="text-cream-dim transition hover:text-gold"
          aria-label="Dismiss"
        >
          ✕
        </button>
      </div>
    </div>
  )
}
