import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { useCart } from '../context/CartContext.jsx'
import { formatPrice } from '../lib/format.js'
import { WhatsAppIcon, StripeIcon } from './Icons.jsx'
import { buildOrderMessage, buildWhatsAppUrl } from '../lib/whatsapp.js'
import { startStripeCheckout } from '../lib/checkout.js'

const EMPTY = { name: '', phone: '', address: '', time: '', notes: '' }

export default function CheckoutModal() {
  const { items, subtotal, isCheckoutOpen, closeCheckout } = useCart()

  const [fulfillment, setFulfillment] = useState('delivery')
  const [form, setForm] = useState(EMPTY)
  const [touched, setTouched] = useState({})
  const [stripeError, setStripeError] = useState('')
  const [loading, setLoading] = useState(false)

  const overlayRef = useRef(null)
  const panelRef = useRef(null)
  const tl = useRef(null)

  // Animation timeline.
  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches
    const ctx = gsap.context(() => {
      gsap.set(overlayRef.current, { autoAlpha: 0 })
      gsap.set(panelRef.current, { autoAlpha: 0, y: 40, scale: 0.97 })
      tl.current = gsap
        .timeline({ paused: true })
        .to(overlayRef.current, {
          autoAlpha: 1,
          duration: prefersReduced ? 0 : 0.25,
        })
        .to(
          panelRef.current,
          {
            autoAlpha: 1,
            y: 0,
            scale: 1,
            duration: prefersReduced ? 0 : 0.4,
            ease: 'power3.out',
          },
          '<',
        )
    })
    return () => ctx.revert()
  }, [])

  useEffect(() => {
    if (!tl.current) return
    if (isCheckoutOpen) tl.current.play()
    else tl.current.reverse()
  }, [isCheckoutOpen])

  useEffect(() => {
    if (!isCheckoutOpen) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e) => e.key === 'Escape' && closeCheckout()
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
    }
  }, [isCheckoutOpen, closeCheckout])

  // ── Validation ──────────────────────────────────────────────────────────
  const errors = {}
  if (!form.name.trim()) errors.name = 'Please enter your name.'
  const phoneDigits = form.phone.replace(/\D/g, '')
  if (!form.phone.trim()) errors.phone = 'Please enter your phone number.'
  else if (phoneDigits.length < 7) errors.phone = 'Enter a valid phone number.'
  if (fulfillment === 'delivery' && !form.address.trim())
    errors.address = 'Address is required for delivery.'

  const isValid = Object.keys(errors).length === 0 && items.length > 0

  const update = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }))
  const blur = (key) => () => setTouched((t) => ({ ...t, [key]: true }))
  const showError = (key) => touched[key] && errors[key]

  const handleWhatsApp = () => {
    if (!isValid) {
      setTouched({ name: true, phone: true, address: true })
      return
    }
    const message = buildOrderMessage({
      items,
      subtotal,
      customer: form,
      fulfillment,
    })
    window.open(buildWhatsAppUrl(message), '_blank', 'noopener,noreferrer')
  }

  const handleStripe = async () => {
    if (!isValid) {
      setTouched({ name: true, phone: true, address: true })
      return
    }
    setStripeError('')
    setLoading(true)
    try {
      await startStripeCheckout({ items, customer: form, fulfillment })
    } catch (err) {
      setStripeError(err.message || 'Something went wrong. Try WhatsApp instead.')
    } finally {
      setLoading(false)
    }
  }

  const fieldClass = (key) =>
    `w-full rounded-xl border bg-charcoal-900/60 px-4 py-2.5 text-sm text-cream placeholder:text-cream-dim/50 outline-none transition focus:border-gold ${
      showError(key) ? 'border-chile-light' : 'border-gold/20'
    }`

  return (
    <div
      className={`fixed inset-0 z-50 flex items-start justify-center overflow-y-auto p-4 sm:items-center ${
        isCheckoutOpen ? '' : 'pointer-events-none'
      }`}
      aria-hidden={!isCheckoutOpen}
    >
      <div
        ref={overlayRef}
        onClick={closeCheckout}
        className="fixed inset-0 bg-black/70 backdrop-blur-sm"
      />

      <div
        ref={panelRef}
        role="dialog"
        aria-label="Checkout"
        className="relative my-4 w-full max-w-3xl overflow-hidden rounded-3xl border border-gold/15 bg-charcoal-800 shadow-2xl"
      >
        <header className="flex items-center justify-between border-b border-gold/10 px-6 py-4">
          <div>
            <h2 className="font-display text-2xl font-bold text-gold">Checkout</h2>
            <p className="text-xs text-cream-dim">
              Local orders only · drop-off, pickup, or delivery
            </p>
          </div>
          <button
            type="button"
            onClick={closeCheckout}
            className="flex h-9 w-9 items-center justify-center rounded-full text-cream-dim transition hover:bg-gold/10 hover:text-gold"
            aria-label="Close checkout"
          >
            ✕
          </button>
        </header>

        <div className="grid gap-0 md:grid-cols-2">
          {/* ── Cart summary ── */}
          <div className="border-b border-gold/10 bg-charcoal-900/40 p-6 md:border-b-0 md:border-r">
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-gold/80">
              Order summary
            </h3>
            {items.length === 0 ? (
              <p className="text-sm text-cream-dim">Your cart is empty.</p>
            ) : (
              <ul className="space-y-3">
                {items.map((i) => (
                  <li key={i.id} className="flex justify-between gap-3 text-sm">
                    <span className="text-cream">
                      {i.name}{' '}
                      <span className="text-cream-dim">
                        ({i.size}) × {i.qty}
                      </span>
                    </span>
                    <span className="shrink-0 font-medium text-cream">
                      {formatPrice(i.price * i.qty)}
                    </span>
                  </li>
                ))}
              </ul>
            )}
            <div className="mt-5 flex items-center justify-between border-t border-gold/10 pt-4">
              <span className="text-sm uppercase tracking-wide text-cream-dim">
                Subtotal
              </span>
              <span className="font-display text-2xl font-bold text-gold">
                {formatPrice(subtotal)}
              </span>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-cream-dim/70">
              Delivery/pickup details are confirmed after you order. Taxes or
              delivery fees, if any, are arranged directly.
            </p>
          </div>

          {/* ── Customer form ── */}
          <div className="p-6">
            {/* Fulfillment selector */}
            <div className="mb-5">
              <span className="mb-2 block text-sm font-medium text-cream">
                How would you like to get it?
              </span>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { id: 'delivery', label: 'Delivery / drop-off' },
                  { id: 'pickup', label: 'Pickup' },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setFulfillment(opt.id)}
                    className={`rounded-xl border px-4 py-2.5 text-sm font-semibold transition ${
                      fulfillment === opt.id
                        ? 'border-gold bg-gold/15 text-gold'
                        : 'border-gold/20 text-cream-dim hover:border-gold/50'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              <div>
                <input
                  className={fieldClass('name')}
                  placeholder="Full name *"
                  value={form.name}
                  onChange={update('name')}
                  onBlur={blur('name')}
                />
                {showError('name') && (
                  <p className="mt-1 text-xs text-chile-light">{errors.name}</p>
                )}
              </div>

              <div>
                <input
                  type="tel"
                  className={fieldClass('phone')}
                  placeholder="Phone number *"
                  value={form.phone}
                  onChange={update('phone')}
                  onBlur={blur('phone')}
                />
                {showError('phone') && (
                  <p className="mt-1 text-xs text-chile-light">{errors.phone}</p>
                )}
              </div>

              {fulfillment === 'delivery' && (
                <div>
                  <input
                    className={fieldClass('address')}
                    placeholder="Delivery address *"
                    value={form.address}
                    onChange={update('address')}
                    onBlur={blur('address')}
                  />
                  {showError('address') && (
                    <p className="mt-1 text-xs text-chile-light">
                      {errors.address}
                    </p>
                  )}
                </div>
              )}

              <input
                className={fieldClass('time')}
                placeholder={
                  fulfillment === 'pickup'
                    ? 'Preferred pickup time (optional)'
                    : 'Preferred drop-off time (optional)'
                }
                value={form.time}
                onChange={update('time')}
              />

              <textarea
                rows={2}
                className={`${fieldClass('notes')} resize-none`}
                placeholder="Notes (optional)"
                value={form.notes}
                onChange={update('notes')}
              />
            </div>

            {/* Order actions */}
            <div className="mt-5 space-y-2">
              <button
                type="button"
                onClick={handleWhatsApp}
                disabled={!isValid}
                className="btn-whatsapp w-full"
              >
                <WhatsAppIcon /> Order via WhatsApp
              </button>
              <button
                type="button"
                onClick={handleStripe}
                disabled={!isValid || loading}
                className="btn-primary w-full"
              >
                <StripeIcon /> {loading ? 'Starting checkout…' : 'Pay online with card'}
              </button>
            </div>

            {!isValid && items.length > 0 && (
              <p className="mt-3 text-center text-xs text-cream-dim/70">
                Fill in the required fields (*) to place your order.
              </p>
            )}
            {stripeError && (
              <p className="mt-3 rounded-lg border border-chile/40 bg-chile/10 px-3 py-2 text-center text-xs text-cream">
                {stripeError}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
