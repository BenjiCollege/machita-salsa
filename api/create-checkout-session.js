// ─────────────────────────────────────────────────────────────────────────────
//  Stripe Checkout — serverless endpoint
//
//  Deploys automatically on Vercel (any file in /api becomes an endpoint at
//  /api/<name>, which matches STRIPE_CHECKOUT_ENDPOINT in src/config.js).
//  For Netlify, move this logic into netlify/functions/ with their handler
//  signature — the Stripe calls are identical.
//
//  Setup:
//    1. npm install stripe   (add it to package.json dependencies)
//    2. In your hosting dashboard, set the env var:
//         STRIPE_SECRET_KEY = sk_live_...  (or sk_test_... while testing)
//    3. Create a Product + Price in the Stripe dashboard for each jar and
//       paste the price ids into src/data/products.js AND the allowlist below.
// ─────────────────────────────────────────────────────────────────────────────
import Stripe from 'stripe'

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY)

// Only these price ids may be purchased. NEVER trust amounts from the client —
// the browser only sends ids + quantities; Stripe resolves the real prices.
const ALLOWED_PRICE_IDS = new Set([
  'price_REPLACE_ORIGINAL_4OZ',
  'price_REPLACE_ORIGINAL_8OZ',
  'price_REPLACE_EXTRA_FUEGO_8OZ',
  'price_REPLACE_GIFT_PACK',
])

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  try {
    const { lineItems, customer, fulfillment } = req.body || {}

    if (!Array.isArray(lineItems) || lineItems.length === 0) {
      return res.status(400).json({ error: 'Cart is empty.' })
    }

    const line_items = lineItems.map((i) => {
      if (!ALLOWED_PRICE_IDS.has(i.price)) {
        throw new Error(`Unknown price id: ${i.price}`)
      }
      const quantity = Math.max(1, Math.min(99, Number(i.quantity) || 1))
      return { price: i.price, quantity }
    })

    const origin =
      req.headers.origin || `https://${req.headers.host || 'localhost'}`

    const session = await stripe.checkout.sessions.create({
      mode: 'payment',
      line_items,
      success_url: `${origin}/?checkout=success`,
      cancel_url: `${origin}/?checkout=cancelled`,
      // Customer + fulfillment details ride along as metadata so they show
      // up on the payment in the Stripe dashboard.
      metadata: {
        customer_name: customer?.name || '',
        customer_phone: customer?.phone || '',
        address: customer?.address || '',
        preferred_time: customer?.time || '',
        notes: customer?.notes || '',
        fulfillment: fulfillment || '',
      },
    })

    return res.status(200).json({ url: session.url })
  } catch (err) {
    console.error('Checkout session error:', err.message)
    return res.status(500).json({ error: 'Could not start checkout.' })
  }
}
