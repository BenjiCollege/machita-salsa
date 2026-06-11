import { WhatsAppIcon } from './Icons.jsx'
import BrandLogo from './BrandLogo.jsx'
import {
  INSTAGRAM_URL,
  INSTAGRAM_HANDLE,
  SELLER_PHONE_DISPLAY,
} from '../config.js'
import { buildWhatsAppUrl } from '../lib/whatsapp.js'

export default function Footer() {
  const year = 2026
  const wa = buildWhatsAppUrl('¡Hola Machita! 🌶️')

  return (
    <footer className="border-t border-gold/10 bg-charcoal-900 px-5 py-12 sm:px-8">
      <div className="container-max grid gap-8 sm:grid-cols-2 md:grid-cols-3">
        <div>
          <a href="#top" className="flex items-center gap-3">
            <BrandLogo
              alt="Machita"
              className="h-12 w-12 rounded-full object-cover ring-1 ring-gold/30"
            />
            <span className="font-display text-3xl font-bold tracking-wide text-gold">
              Machita
            </span>
          </a>
          <p className="mt-3 font-display text-sm italic text-cream-dim">
            Hecha con fuego. Hecha con fuerza.
          </p>
          <p className="mt-4 max-w-xs text-sm text-cream-dim">
            Handcrafted salsa macha, made locally in small batches.
          </p>
        </div>

        <div>
          <h4 className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-gold/80">
            Explore
          </h4>
          <ul className="space-y-2 text-sm text-cream-dim">
            <li>
              <a href="#products" className="transition hover:text-gold">
                Shop
              </a>
            </li>
            <li>
              <a href="#story" className="transition hover:text-gold">
                Our story
              </a>
            </li>
            <li>
              <a href="#how-to-use" className="transition hover:text-gold">
                How to use
              </a>
            </li>
            <li>
              <a href="#faq" className="transition hover:text-gold">
                FAQ
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-gold/80">
            Connect
          </h4>
          <ul className="space-y-2 text-sm text-cream-dim">
            <li>
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 transition hover:text-gold"
              >
                📷 Instagram {INSTAGRAM_HANDLE}
              </a>
            </li>
            <li>
              <a
                href={wa}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 transition hover:text-gold"
              >
                <WhatsAppIcon width={16} height={16} /> WhatsApp{' '}
                {SELLER_PHONE_DISPLAY}
              </a>
            </li>
            <li className="pt-1 text-cream-dim/70">📍 Local orders only</li>
          </ul>
        </div>
      </div>

      <div className="container-max mt-10 flex flex-col items-center justify-between gap-3 border-t border-gold/10 pt-6 text-xs text-cream-dim/60 sm:flex-row">
        <p>© {year} Machita. All rights reserved.</p>
        <p>Made with fuego 🔥 — local, handcrafted, family-owned.</p>
      </div>
    </footer>
  )
}
