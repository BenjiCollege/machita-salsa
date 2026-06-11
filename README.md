# Machita — Salsa Macha

> Hecha con fuego. Hecha con fuerza.

A premium, bilingual (English/Español), mobile-first storefront for
**Machita**, a small local handcrafted salsa macha brand. Orders are placed
online and delivered to the seller by **WhatsApp** or **email** — payment is
arranged directly (no online payments).

## Stack

- **React 18** + **Vite 5** (no router dependency — tiny path switch)
- **Tailwind CSS 3** — themable palette via CSS variables
- **GSAP** + ScrollTrigger animations
- **i18n** — full EN/ES translations, auto-detected, toggle in navbar
- **Light/dark themes** — warm parchment (default) and dark charcoal

## Getting started

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build → dist/
```

## Editing content

All editable content lives in one file: **`public/content.json`** —
contact details (WhatsApp, email, owner, Instagram), hero/story text (EN+ES),
testimonials, and the product catalog (names, prices, descriptions, badges,
images). Edit that file, redeploy, and the changes are live.

- Each text field is an object like `{ "en": "...", "es": "..." }`.
- Products and testimonials support `"enabled": false` to hide an item
  without deleting it.
- Product images: set `"image"` to a path in `public/products/` (or a data
  URL). Drop photos into `public/products/` using the referenced filenames;
  run `scripts/optimize-images.ps1` to keep them light.
- `src/data/defaultContent.js` is the bundled fallback used if `content.json`
  is missing — keep its shape in sync.

## Ordering flow

- Cart persists to `localStorage`; checkout collects name, phone,
  delivery/pickup, address, preferred time and notes with validation.
- **WhatsApp** — opens `wa.me/<number>` with the full order summary.
- **Email** — opens the customer's mail app via `mailto:` with the same
  summary pre-filled.
- Order messages are generated in the customer's current language.

## Languages

`src/i18n/translations.js` holds every UI string in EN and ES. The site
auto-detects Spanish browsers, remembers the visitor's choice, and updates
`<html lang>`, the page title and meta description on toggle.

## Deploying (Vercel)

1. Push to GitHub → import at vercel.com. `vercel.json` rewrites all paths to
   the SPA so the styled 404 page works.
2. Before launch, replace `machita.example.com` with your real domain in
   `public/robots.txt`, `public/sitemap.xml`, and add absolute URLs to the
   OG tags in `index.html`.
3. Update contact details and products by editing `public/content.json`.

## Quality checks

```bash
npm run lint     # ESLint (flat config, React + hooks rules)
npm test         # Vitest unit tests (cart auto-upgrade + order messages)
npm run build    # production build
```

## Security & anti-spam

- **No secrets in the client.** Orders are sent via the customer's own
  WhatsApp/email (no backend receives them), so there are no API keys to
  leak. Contact details are intentionally public. Safe to open-source.
- **Checkout bot protection** (always on, invisible): a honeypot field plus a
  time-trap (`MIN_FORM_SECONDS` in `src/config.js`) silently drop automated
  submissions.
- **Optional reCAPTCHA v2** — set `VITE_RECAPTCHA_SITE_KEY` (see `.env.example`)
  to require the "I'm not a robot" checkbox before an order can be placed.
- **`npm audit`** currently reports a *moderate, dev-only* advisory in
  esbuild/vite (the dev server). It does **not** affect the static production
  build. Avoid `npm audit fix --force`, which would force a breaking Vite
  major; upgrade Vite deliberately when convenient.

## Structure

```
src/
  components/   UI + section components
  context/      Cart, Theme, Language, Content providers
  data/         defaultContent.js — fallback for content.json
  i18n/         translations.js — all EN/ES UI strings
  lib/          whatsapp.js, email.js, cart.js, format.js
  config.js     currency + anti-bot settings
public/
  content.json  editable site content (contact, text, products)
  logo.jpg      dark label · logo-light.jpg — cream label (light mode)
```

## Notes

- All animations respect `prefers-reduced-motion`.
- Local orders only — messaging is reflected throughout the UI in both
  languages.
