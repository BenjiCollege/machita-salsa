import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { useCart } from '../context/CartContext.jsx'
import { useLang } from '../context/LanguageContext.jsx'
import { useContent } from '../context/ContentContext.jsx'
import { useRecaptcha } from '../hooks/useRecaptcha.js'
import { MIN_FORM_SECONDS, RECAPTCHA_SITE_KEY } from '../config.js'
import { formatPrice } from '../lib/format.js'
import { WhatsAppIcon, MailIcon } from './Icons.jsx'
import { buildOrderMessage, buildWhatsAppUrl } from '../lib/whatsapp.js'
import { buildOrderMailto } from '../lib/email.js'

const EMPTY = { name: '', phone: '', address: '', time: '', notes: '' }

export default function CheckoutModal() {
  const { items, subtotal, isCheckoutOpen, closeCheckout } = useCart()
  const { lang, t } = useLang()
  const { content } = useContent()

  const [fulfillment, setFulfillment] = useState('delivery')
  const [form, setForm] = useState(EMPTY)
  const [touched, setTouched] = useState({})

  // ── Anti-bot: invisible honeypot + time-trap + optional reCAPTCHA ─────────
  const [honeypot, setHoneypot] = useState('') // must stay empty (humans can't see it)
  const openedAt = useRef(0)
  const {
    containerRef: captchaRef,
    token: captchaToken,
    reset: resetCaptcha,
    enabled: captchaEnabled,
  } = useRecaptcha(RECAPTCHA_SITE_KEY, isCheckoutOpen)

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
    if (isCheckoutOpen) {
      tl.current.play()
      openedAt.current = Date.now() // start the time-trap
    } else {
      tl.current.reverse()
    }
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
  if (!form.name.trim()) errors.name = t.checkout.errName
  const phoneDigits = form.phone.replace(/\D/g, '')
  if (!form.phone.trim()) errors.phone = t.checkout.errPhone
  else if (phoneDigits.length < 7) errors.phone = t.checkout.errPhoneValid
  if (fulfillment === 'delivery' && !form.address.trim())
    errors.address = t.checkout.errAddress

  // Order is allowed only when fields are valid AND (if enabled) the reCAPTCHA
  // checkbox has been passed. The honeypot/time-trap are checked at submit.
  const fieldsValid = Object.keys(errors).length === 0 && items.length > 0
  const isValid = fieldsValid && (!captchaEnabled || Boolean(captchaToken))

  const update = (key) => (e) =>
    setForm((f) => ({ ...f, [key]: e.target.value }))
  const blur = (key) => () => setTouched((tt) => ({ ...tt, [key]: true }))
  const showError = (key) => touched[key] && errors[key]

  const order = { items, subtotal, customer: form, fulfillment, lang }

  // Returns true if the submission looks automated (honeypot filled or the
  // form was completed implausibly fast). Bots get silently dropped.
  const looksLikeBot = () => {
    if (honeypot.trim() !== '') return true
    const elapsed = (Date.now() - openedAt.current) / 1000
    return elapsed < MIN_FORM_SECONDS
  }

  const guard = () => {
    if (!fieldsValid) {
      setTouched({ name: true, phone: true, address: true })
      return false
    }
    if (captchaEnabled && !captchaToken) return false
    if (looksLikeBot()) return false
    return true
  }

  const handleWhatsApp = () => {
    if (!guard()) return
    const message = buildOrderMessage(order)
    window.open(
      buildWhatsAppUrl(content.contact.whatsappNumber, message),
      '_blank',
      'noopener,noreferrer',
    )
    resetCaptcha()
  }

  const handleEmail = () => {
    if (!guard()) return
    window.location.href = buildOrderMailto(content.contact.email, order)
    resetCaptcha()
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
        aria-label={t.checkout.title}
        className="relative my-4 w-full max-w-3xl overflow-hidden rounded-3xl border border-gold/15 bg-charcoal-800 shadow-2xl"
      >
        <header className="flex items-center justify-between border-b border-gold/10 px-6 py-4">
          <div>
            <h2 className="font-display text-2xl font-bold text-gold">
              {t.checkout.title}
            </h2>
            <p className="text-xs text-cream-dim">{t.checkout.subtitle}</p>
          </div>
          <button
            type="button"
            onClick={closeCheckout}
            className="flex h-9 w-9 items-center justify-center rounded-full text-cream-dim transition hover:bg-gold/10 hover:text-gold"
            aria-label={t.checkout.close}
          >
            ✕
          </button>
        </header>

        <div className="grid gap-0 md:grid-cols-2">
          {/* ── Cart summary ── */}
          <div className="border-b border-gold/10 bg-charcoal-900/40 p-6 md:border-b-0 md:border-r">
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-gold/80">
              {t.checkout.summary}
            </h3>
            {items.length === 0 ? (
              <p className="text-sm text-cream-dim">{t.checkout.emptyCart}</p>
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
                {t.checkout.subtotal}
              </span>
              <span className="font-display text-2xl font-bold text-gold">
                {formatPrice(subtotal)}
              </span>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-cream-dim/70">
              {t.checkout.note}
            </p>
          </div>

          {/* ── Customer form ── */}
          <div className="p-6">
            {/* Fulfillment selector */}
            <div className="mb-5">
              <span className="mb-2 block text-sm font-medium text-cream">
                {t.checkout.fulfillmentQ}
              </span>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { id: 'delivery', label: t.checkout.delivery },
                  { id: 'pickup', label: t.checkout.pickup },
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
                  placeholder={t.checkout.name}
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
                  placeholder={t.checkout.phone}
                  value={form.phone}
                  onChange={update('phone')}
                  onBlur={blur('phone')}
                />
                {showError('phone') && (
                  <p className="mt-1 text-xs text-chile-light">
                    {errors.phone}
                  </p>
                )}
              </div>

              {fulfillment === 'delivery' && (
                <div>
                  <input
                    className={fieldClass('address')}
                    placeholder={t.checkout.address}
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
                    ? t.checkout.timePickup
                    : t.checkout.timeDelivery
                }
                value={form.time}
                onChange={update('time')}
              />

              <textarea
                rows={2}
                className={`${fieldClass('notes')} resize-none`}
                placeholder={t.checkout.notes}
                value={form.notes}
                onChange={update('notes')}
              />
            </div>

            {/* Honeypot — hidden from real users; bots fill it and get dropped */}
            <div aria-hidden="true" className="absolute left-[-9999px] top-0 h-0 w-0 overflow-hidden">
              <label>
                Company
                <input
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                />
              </label>
            </div>

            {/* Optional reCAPTCHA */}
            {captchaEnabled && (
              <div ref={captchaRef} className="mt-4 flex justify-center" />
            )}

            {/* Order actions */}
            <div className="mt-5 space-y-2">
              <button
                type="button"
                onClick={handleWhatsApp}
                disabled={!isValid}
                className="btn-whatsapp w-full"
              >
                <WhatsAppIcon /> {t.checkout.orderWhatsApp}
              </button>
              <button
                type="button"
                onClick={handleEmail}
                disabled={!isValid}
                className="btn-primary w-full"
              >
                <MailIcon width={18} height={18} /> {t.checkout.orderEmail}
              </button>
            </div>

            {!isValid && items.length > 0 && (
              <p className="mt-3 text-center text-xs text-cream-dim/70">
                {t.checkout.fillRequired}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
