// ─────────────────────────────────────────────────────────────────────────────
//  Machita — site configuration
//  Update these values with the real seller details before going live.
// ─────────────────────────────────────────────────────────────────────────────

// WhatsApp number in international format, DIGITS ONLY (no +, spaces or dashes).
// Example for a US number: '15551234567'
export const SELLER_PHONE_NUMBER = '15551234567'

// Public-facing display version of the same number.
export const SELLER_PHONE_DISPLAY = '+1 (555) 123-4567'

// Instagram handle / URL (placeholder).
export const INSTAGRAM_URL = 'https://instagram.com/machita.salsa'
export const INSTAGRAM_HANDLE = '@machita.salsa'

// Currency used for display + Stripe.
export const CURRENCY = 'USD'

// ── Stripe ──────────────────────────────────────────────────────────────────
// 1. Set VITE_STRIPE_PUBLISHABLE_KEY in .env.local (dev) and in your hosting
//    dashboard (production). See .env.example. Publishable keys (pk_...) are
//    safe to expose in the browser; the SECRET key lives only in the
//    serverless function's STRIPE_SECRET_KEY env var.
// 2. Add a `stripePriceId` to each product in ./data/products.js and to the
//    allowlist in api/create-checkout-session.js.
export const STRIPE_PUBLISHABLE_KEY =
  import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY || 'pk_test_REPLACE_ME'

// Your backend endpoint that creates a Stripe Checkout Session.
// e.g. a serverless function at /api/create-checkout-session
export const STRIPE_CHECKOUT_ENDPOINT = '/api/create-checkout-session'
