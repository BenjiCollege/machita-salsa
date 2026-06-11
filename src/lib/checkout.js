import { loadStripe } from '@stripe/stripe-js'
import {
  STRIPE_CHECKOUT_ENDPOINT,
  STRIPE_PUBLISHABLE_KEY,
} from '../config.js'

// Lazily load Stripe.js once.
let stripePromise
function getStripe() {
  if (!stripePromise) {
    stripePromise = loadStripe(STRIPE_PUBLISHABLE_KEY)
  }
  return stripePromise
}

/**
 * Stripe Checkout integration.
 *
 * The matching backend lives at /api/create-checkout-session.js (deploys
 * automatically on Vercel). It validates the line items, creates a Checkout
 * Session, and returns { url }. This function redirects the browser there.
 * After payment, Stripe sends the customer back to /?checkout=success
 * (handled by OrderStatusBanner, which clears the cart) or /?checkout=cancelled.
 */
export async function startStripeCheckout({ items, customer, fulfillment }) {
  // ── Build the payload your backend expects ────────────────────────────────
  const payload = {
    lineItems: items.map((i) => ({
      // Make sure each product in data/products.js has a real stripePriceId.
      price: i.stripePriceId,
      quantity: i.qty,
    })),
    customer,
    fulfillment,
  }

  // If keys haven't been configured yet, fail loudly but gracefully.
  if (STRIPE_PUBLISHABLE_KEY.includes('REPLACE_ME')) {
    throw new Error(
      'Stripe is not configured yet. Add STRIPE_PUBLISHABLE_KEY in src/config.js, ' +
        'real price IDs in src/data/products.js, and deploy the checkout endpoint.',
    )
  }

  // ── Call your backend to create the Checkout Session ──────────────────────
  const res = await fetch(STRIPE_CHECKOUT_ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  })

  if (!res.ok) {
    throw new Error('Could not start checkout. Please try again.')
  }

  const data = await res.json()

  // Preferred: backend returns the hosted Session URL.
  if (data.url) {
    window.location.href = data.url
    return
  }

  // Fallback: backend returns a Session id, redirect via Stripe.js.
  if (data.id) {
    const stripe = await getStripe()
    await stripe.redirectToCheckout({ sessionId: data.id })
    return
  }

  throw new Error('Unexpected checkout response from server.')
}
