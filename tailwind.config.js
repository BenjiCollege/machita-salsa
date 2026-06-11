/** @type {import('tailwindcss').Config} */

// All brand colors resolve to CSS variables defined in src/index.css so the
// palette can flip between dark (charcoal) and light (parchment) themes.
// The `<alpha-value>` slot keeps Tailwind opacity modifiers (gold/30) working.
const v = (name) => `rgb(var(${name}) / <alpha-value>)`

export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Surfaces — charcoal in dark mode, warm parchment in light mode
        charcoal: {
          DEFAULT: v('--c-surface'),
          900: v('--c-surface-deep'),
          800: v('--c-surface'),
          700: v('--c-surface-raised'),
          600: v('--c-surface-high'),
        },
        // Brand gold — bright on charcoal, deep bronze on parchment
        gold: {
          DEFAULT: v('--c-gold'),
          light: v('--c-gold-light'),
          dark: v('--c-gold-dark'),
        },
        // Deep chile red accents
        chile: {
          DEFAULT: v('--c-chile'),
          light: v('--c-chile-light'),
          dark: v('--c-chile-dark'),
        },
        // Body text — cream on dark, warm brown ink on light
        cream: {
          DEFAULT: v('--c-ink'),
          dim: v('--c-ink-dim'),
        },
      },
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        body: ['"Inter"', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'grain':
          "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.04'/%3E%3C/svg%3E\")",
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-14px)' },
        },
      },
      animation: {
        float: 'float 5s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
