import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import QuantitySelector from './QuantitySelector.jsx'
import { useCart } from '../context/CartContext.jsx'
import { useLang } from '../context/LanguageContext.jsx'
import { formatPrice } from '../lib/format.js'

export default function CartDrawer() {
  const {
    items,
    subtotal,
    count,
    setQty,
    removeItem,
    isCartOpen,
    closeCart,
    openCheckout,
    upgradeNotice,
    packSavings,
    dismissUpgradeNotice,
  } = useCart()
  const { t } = useLang()

  const overlayRef = useRef(null)
  const panelRef = useRef(null)
  const tl = useRef(null)

  // Build the slide-in timeline once.
  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches

    const ctx = gsap.context(() => {
      gsap.set(panelRef.current, { xPercent: 100 })
      gsap.set(overlayRef.current, { autoAlpha: 0 })

      tl.current = gsap
        .timeline({ paused: true })
        .to(overlayRef.current, {
          autoAlpha: 1,
          duration: prefersReduced ? 0 : 0.25,
          ease: 'power1.out',
        })
        .to(
          panelRef.current,
          {
            xPercent: 0,
            duration: prefersReduced ? 0 : 0.4,
            ease: 'power3.out',
          },
          '<',
        )
    })

    return () => ctx.revert()
  }, [])

  // Play / reverse on open state.
  useEffect(() => {
    if (!tl.current) return
    if (isCartOpen) tl.current.play()
    else tl.current.reverse()
  }, [isCartOpen])

  // Lock body scroll + close on Escape.
  useEffect(() => {
    if (!isCartOpen) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e) => e.key === 'Escape' && closeCart()
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
    }
  }, [isCartOpen, closeCart])

  return (
    <div
      className={`fixed inset-0 z-50 ${isCartOpen ? '' : 'pointer-events-none'}`}
      aria-hidden={!isCartOpen}
    >
      {/* Overlay */}
      <div
        ref={overlayRef}
        onClick={closeCart}
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
      />

      {/* Panel */}
      <aside
        ref={panelRef}
        className="absolute right-0 top-0 flex h-full w-full max-w-md flex-col border-l border-gold/15 bg-charcoal-800 shadow-2xl"
        role="dialog"
        aria-label={t.cart.title}
      >
        <header className="flex items-center justify-between border-b border-gold/10 px-5 py-4">
          <h2 className="font-display text-xl font-bold text-gold">
            {t.cart.title}{' '}
            {count > 0 && <span className="text-cream-dim">· {count}</span>}
          </h2>
          <button
            type="button"
            onClick={closeCart}
            className="flex h-9 w-9 items-center justify-center rounded-full text-cream-dim transition hover:bg-gold/10 hover:text-gold"
            aria-label={t.cart.close}
          >
            ✕
          </button>
        </header>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-5 py-4">
          {upgradeNotice && (
            <div className="mb-4 flex items-start gap-3 rounded-xl border border-gold/40 bg-gold/10 px-4 py-3">
              <span className="text-xl" aria-hidden>
                🎁
              </span>
              <div className="flex-1">
                <p className="text-sm font-semibold text-gold">
                  {t.cart.upgradeTitle}
                </p>
                <p className="mt-0.5 text-xs text-cream-dim">
                  {t.cart.upgradeBody.replace('{amount}', formatPrice(packSavings))}
                </p>
              </div>
              <button
                type="button"
                onClick={dismissUpgradeNotice}
                className="text-cream-dim transition hover:text-gold"
                aria-label={t.cart.close}
              >
                ✕
              </button>
            </div>
          )}
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center text-cream-dim">
              <span className="mb-3 text-5xl">🌶️</span>
              <p className="font-display text-lg">{t.cart.empty}</p>
              <p className="mt-1 text-sm">{t.cart.emptyHint}</p>
              <button
                type="button"
                onClick={closeCart}
                className="btn-outline mt-6"
              >
                {t.cart.browse}
              </button>
            </div>
          ) : (
            <ul className="space-y-4">
              {items.map((i) => (
                <li
                  key={i.id}
                  className="flex gap-4 rounded-xl border border-gold/10 bg-charcoal-700/50 p-3"
                >
                  <div className="flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="font-display font-semibold text-cream">
                          {i.name}
                        </p>
                        <p className="text-xs text-cream-dim">{i.size}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeItem(i.id)}
                        className="text-xs text-cream-dim transition hover:text-chile-light"
                        aria-label={`${t.cart.remove} ${i.name}`}
                      >
                        {t.cart.remove}
                      </button>
                    </div>
                    <div className="mt-3 flex items-center justify-between">
                      <QuantitySelector
                        value={i.qty}
                        onChange={(q) => setQty(i.id, q)}
                      />
                      <span className="font-semibold text-gold">
                        {formatPrice(i.price * i.qty)}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <footer className="border-t border-gold/10 px-5 py-4">
            <div className="mb-4 flex items-center justify-between">
              <span className="text-sm uppercase tracking-wide text-cream-dim">
                {t.cart.subtotal}
              </span>
              <span className="font-display text-2xl font-bold text-gold">
                {formatPrice(subtotal)}
              </span>
            </div>
            <button
              type="button"
              onClick={openCheckout}
              className="btn-primary w-full"
            >
              {t.cart.checkout}
            </button>
            <p className="mt-3 text-center text-xs text-cream-dim/70">
              {t.cart.footnote}
            </p>
          </footer>
        )}
      </aside>
    </div>
  )
}
