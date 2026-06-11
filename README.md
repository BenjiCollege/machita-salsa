# Machita — Salsa Macha

> Hecha con fuego. Hecha con fuerza.

A premium, mobile-first storefront for **Machita**, a small local handcrafted
salsa macha brand. Built with React + Vite + Tailwind, with GSAP scroll
animations, a localStorage cart, WhatsApp ordering, and Stripe checkout.

## Stack

- **React 18** + **Vite 5**
- **Tailwind CSS 3** (custom charcoal / gold / chile-red theme)
- **GSAP** + ScrollTrigger (hero fade-in, floating jar, scroll reveals, cart slide-in)
- **Stripe Checkout** (placeholder integration — see below)
- **WhatsApp** order submission via `wa.me` deep links

## Getting started

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build → dist/
npm run preview    # preview the production build
```

## Configuration

Everything you need to make it live is in **`src/config.js`**:

| Setting | What to do |
| --- | --- |
| `SELLER_PHONE_NUMBER` | WhatsApp number, digits only (e.g. `15551234567`) |
| `SELLER_PHONE_DISPLAY` | Pretty version shown in the footer |
| `INSTAGRAM_URL` / `INSTAGRAM_HANDLE` | Your Instagram |
| `STRIPE_PUBLISHABLE_KEY` | Your `pk_live_…` / `pk_test_…` key |
| `STRIPE_CHECKOUT_ENDPOINT` | Backend route that creates a Checkout Session |

### Products

Edit **`src/data/products.js`** — prices, descriptions, and the Stripe
`stripePriceId` for each item. Drop product photos in **`public/products/`**
using the filenames listed there (a styled jar mockup shows until you do).

### Stripe checkout

The backend is included: **`api/create-checkout-session.js`** deploys
automatically as a serverless function on Vercel. To go live:

1. Set `STRIPE_SECRET_KEY` and `VITE_STRIPE_PUBLISHABLE_KEY` env vars in your
   hosting dashboard (see `.env.example`).
2. Create Prices in Stripe and paste their ids into `src/data/products.js`
   **and** the `ALLOWED_PRICE_IDS` allowlist in the API function.

After payment, Stripe redirects to `/?checkout=success`, which clears the
cart and shows a confirmation banner. Until keys are added, the card button
shows a helpful message and customers can still order via WhatsApp.

### Light & dark mode

The site ships with two themes — warm parchment light mode (the default) and
dark charcoal — toggled from the navbar and persisted to `localStorage`. The
logo swaps automatically:

- `public/logo.jpg` — dark label (dark mode; optimized — the full-resolution
  original is kept in `brand-assets/`)
- `public/logo-light.png` — cream label (light mode; falls back to the dark
  label if missing)

## Structure

```
src/
  components/   UI + section components (Hero, Products, CartDrawer, …)
  context/      CartContext — cart state + localStorage persistence
  data/         products.js — the catalog
  hooks/        useReveal — GSAP scroll-reveal helper
  lib/          whatsapp.js, checkout.js, format.js
  config.js     all the things you edit to go live
```

## Notes

- Cart persists to `localStorage` (`machita-cart-v1`).
- All animations respect `prefers-reduced-motion`.
- Local orders only — messaging is reflected throughout the UI.
