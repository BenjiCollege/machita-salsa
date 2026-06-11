// ─────────────────────────────────────────────────────────────────────────────
//  Machita — site configuration
//
//  Contact details, socials, products and editable texts live in
//  public/content.json. Only true build-time settings remain here.
// ─────────────────────────────────────────────────────────────────────────────

// Currency used for price display.
export const CURRENCY = 'USD'

// ── Anti-bot ─────────────────────────────────────────────────────────────────
// The checkout form is always protected by an invisible honeypot field and a
// time-trap (a submission faster than this many ms is treated as a bot).
export const MIN_FORM_SECONDS = 3

// Optional Google reCAPTCHA v2 ("I'm not a robot" checkbox). Leave empty to
// disable. When set, customers must pass the checkbox before placing an order.
// Get a key at https://www.google.com/recaptcha/admin (reCAPTCHA v2 "Checkbox").
// Note: for full protection the token should also be verified server-side —
// since orders are sent client-side via WhatsApp/email, the checkbox here acts
// as a client gate that stops automated form bots.
export const RECAPTCHA_SITE_KEY =
  import.meta.env.VITE_RECAPTCHA_SITE_KEY || ''
