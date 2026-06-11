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
- **Admin dashboard** at `/admin` — edit texts, socials, products; upload images

## Getting started

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build → dist/
```

## Content & the admin dashboard

All editable content lives in **`public/content.json`**: contact details
(WhatsApp, email, Instagram), hero/story texts (EN+ES), testimonials, and the
product catalog (names, prices, descriptions, badges, images).

Open **`/admin`** (passcode in `src/config.js` → `ADMIN_PASSCODE`,
default `machita-fuego`). It's a split-screen visual editor: edit on the left,
see the real site update **live** on the right (with its own EN/ES + light/dark
preview toggles).

- **Brand & Story** — hero + story text with a rich-text editor (TipTap:
  bold, italic, lists), bilingual.
- **Products** — add, remove, disable/enable, reorder, edit prices/descriptions,
  and upload images.
- **Testimonials** — add, remove, disable/enable, reorder.
- **Contact** — WhatsApp, email, owner, Instagram.

Publishing (static site, no backend):

1. **Save draft** — previews changes live on that device only.
2. **Download content.json** — exports everything; uploaded product images
   are resized (max 800px JPEG) and embedded right in the file.
3. Replace `public/content.json` in the project and redeploy — the changes
   go live for everyone.

The admin (and its heavy editor) is code-split, so none of it ships in the
public site bundle — it only loads when visiting `/admin`.

> The passcode is a convenience gate, not security: the dashboard can only
> create a local draft and download a file. It cannot change the live site.

Product photos can also be dropped directly into `public/products/` using the
filenames referenced in content.json.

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
   the SPA so `/admin` and the styled 404 page work.
2. Before launch, replace `machita.example.com` with your real domain in
   `public/robots.txt`, `public/sitemap.xml`, and add absolute URLs to the
   OG tags in `index.html`.
3. Update the contact details via `/admin` → download → commit content.json.

## Quality checks

```bash
npm run lint     # ESLint (flat config, React + hooks rules)
npm test         # Vitest unit tests (cart auto-upgrade + order messages)
npm run build    # production build
```

## Security & anti-spam

- **No secrets in the client.** Orders are sent via the customer's own
  WhatsApp/email (no backend receives them), so there are no API keys to
  leak. Contact details are intentionally public; the `/admin` passcode is a
  convenience gate only (documented in `src/config.js`).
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
  admin/        AdminDashboard — content editor + image upload
  components/   UI + section components
  context/      Cart, Theme, Language, Content providers
  data/         defaultContent.js — fallback for content.json
  i18n/         translations.js — all EN/ES UI strings
  lib/          whatsapp.js, email.js, format.js
  config.js     currency + admin passcode
public/
  content.json  editable site content (published via /admin workflow)
  logo.jpg      dark label · logo-light.jpg — cream label (light mode)
```

## Notes

- All animations respect `prefers-reduced-motion`.
- `/admin` is `noindex` and disallowed in robots.txt.
- Local orders only — messaging is reflected throughout the UI in both
  languages.
