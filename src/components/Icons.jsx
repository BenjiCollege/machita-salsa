// Lightweight inline icon set. All inherit `currentColor`.
const base = {
  width: 24,
  height: 24,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.6,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
}

export const CartIcon = (p) => (
  <svg {...base} {...p}>
    <circle cx="9" cy="20" r="1.5" />
    <circle cx="18" cy="20" r="1.5" />
    <path d="M2 3h2.5l2 12.5h11l2-9H6" />
  </svg>
)

export const WhatsAppIcon = (p) => (
  <svg viewBox="0 0 24 24" fill="currentColor" width={20} height={20} {...p}>
    <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.86 9.86 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm0 18.15h-.01a8.2 8.2 0 0 1-4.18-1.15l-.3-.18-3.11.82.83-3.04-.2-.31a8.18 8.18 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24 2.2 0 4.27.86 5.83 2.42a8.2 8.2 0 0 1 2.41 5.83c0 4.54-3.7 8.23-8.25 8.23Zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.16.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-2-1.23-.74-.66-1.24-1.48-1.38-1.73-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.13-.15.17-.25.25-.42.08-.17.04-.31-.02-.43-.06-.12-.56-1.35-.77-1.85-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.23.25-.86.85-.86 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.25 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.68-1.18.21-.58.21-1.07.14-1.18-.06-.1-.22-.16-.47-.28Z" />
  </svg>
)

export const TacoIcon = (p) => (
  <svg {...base} {...p}>
    <path d="M3 16a9 9 0 0 1 18 0Z" />
    <path d="M3 16h18l-1.5 2.5a2 2 0 0 1-1.7 1H6.2a2 2 0 0 1-1.7-1Z" />
    <path d="M8 13l1 2M12 12v3M16 13l-1 2" />
  </svg>
)

export const EggIcon = (p) => (
  <svg {...base} {...p}>
    <path d="M12 3c3 0 6 5 6 9a6 6 0 1 1-12 0c0-4 3-9 6-9Z" />
    <circle cx="12" cy="13" r="2.5" />
  </svg>
)

export const PizzaIcon = (p) => (
  <svg {...base} {...p}>
    <path d="M12 3 21 19a1 1 0 0 1-.9 1.5L4 21a1 1 0 0 1-1-1.4Z" />
    <circle cx="10" cy="11" r="1" />
    <circle cx="14" cy="14" r="1" />
    <circle cx="9" cy="16" r="1" />
  </svg>
)

export const RamenIcon = (p) => (
  <svg {...base} {...p}>
    <path d="M3 11h18a9 9 0 0 1-18 0Z" />
    <path d="M6 7c0-1 1-1 1-2M10 7c0-1 1-1 1-2M14 7c0-1 1-1 1-2" />
    <path d="M14 13l6-3" />
  </svg>
)

export const MeatIcon = (p) => (
  <svg {...base} {...p}>
    <path d="M14 4a6 6 0 0 0-8 8l-2.5 2.5a2.1 2.1 0 0 0 3 3L9 15a6 6 0 0 0 8-8Z" />
    <circle cx="13.5" cy="7.5" r="1.5" />
  </svg>
)

export const ToastIcon = (p) => (
  <svg {...base} {...p}>
    <path d="M5 9a7 7 0 0 1 14 0v9a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2Z" />
    <path d="M8 14c1.5-1.5 3-1.5 4 0s2.5 1.5 4 0" />
  </svg>
)

export const BowlIcon = (p) => (
  <svg {...base} {...p}>
    <path d="M3 11h18a9 9 0 0 1-18 0Z" />
    <path d="M12 11a4 4 0 0 1 4-4M12 11a4 4 0 0 0-4-4" />
  </svg>
)

export const SunIcon = (p) => (
  <svg {...base} {...p}>
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
  </svg>
)

export const MoonIcon = (p) => (
  <svg {...base} {...p}>
    <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" />
  </svg>
)

export const StripeIcon = (p) => (
  <svg viewBox="0 0 24 24" fill="currentColor" width={18} height={18} {...p}>
    <path d="M13.5 6.2c-1 0-1.6.3-1.6.9 0 .7.9 1 2 1.4 1.8.6 4.2 1.4 4.2 4.3 0 2.8-2.2 4.3-5.4 4.3-1.3 0-2.8-.3-4.2-.9v-3.3c1.3.7 3 1.2 4.2 1.2 1.1 0 1.7-.3 1.7-1 0-.8-1-1.2-2.1-1.6-1.7-.6-4-1.4-4-4.1 0-2.7 2.1-4.3 5.2-4.3 1.3 0 2.5.2 3.8.7v3.2c-1.2-.6-2.6-1-3.8-1Z" />
  </svg>
)
