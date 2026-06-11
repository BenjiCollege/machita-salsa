// ─────────────────────────────────────────────────────────────────────────────
//  Machita — site configuration
//
//  Contact details, socials, products and editable texts now live in
//  public/content.json, managed from the /admin dashboard. Only true
//  build-time settings remain here.
// ─────────────────────────────────────────────────────────────────────────────

// Currency used for price display.
export const CURRENCY = 'USD'

// Passcode for the /admin dashboard. NOTE: this is a convenience gate, not
// real security — the dashboard can only create a local draft and download a
// content.json file; it cannot change the live site by itself. Publishing
// always happens by replacing public/content.json and redeploying.
export const ADMIN_PASSCODE = 'machita-fuego'
