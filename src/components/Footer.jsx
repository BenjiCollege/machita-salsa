import { WhatsAppIcon } from './Icons.jsx'
import BrandLogo from './BrandLogo.jsx'
import { useLang } from '../context/LanguageContext.jsx'
import { useContent } from '../context/ContentContext.jsx'
import { buildWhatsAppUrl } from '../lib/whatsapp.js'

export default function Footer() {
  const year = new Date().getFullYear()
  const { t } = useLang()
  const { content } = useContent()
  const { contact } = content

  const wa = buildWhatsAppUrl(contact.whatsappNumber, '¡Hola Machita! 🌶️')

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
          <p className="mt-4 max-w-xs text-sm text-cream-dim">{t.footer.blurb}</p>
          {contact.owner && (
            <p className="mt-3 text-sm font-medium text-gold/90">
              {t.footer.ownedBy.replace('{owner}', contact.owner)}
            </p>
          )}
        </div>

        <div>
          <h4 className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-gold/80">
            {t.footer.explore}
          </h4>
          <ul className="space-y-2 text-sm text-cream-dim">
            <li>
              <a href="#products" className="transition hover:text-gold">
                {t.footer.links.shop}
              </a>
            </li>
            <li>
              <a href="#story" className="transition hover:text-gold">
                {t.footer.links.story}
              </a>
            </li>
            <li>
              <a href="#how-to-use" className="transition hover:text-gold">
                {t.footer.links.howto}
              </a>
            </li>
            <li>
              <a href="#faq" className="transition hover:text-gold">
                {t.footer.links.faq}
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-gold/80">
            {t.footer.connect}
          </h4>
          <ul className="space-y-2 text-sm text-cream-dim">
            <li>
              <a
                href={contact.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 transition hover:text-gold"
              >
                📷 Instagram {contact.instagramHandle}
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
                {contact.phoneDisplay}
              </a>
            </li>
            <li>
              <a
                href={`mailto:${contact.email}`}
                className="inline-flex items-center gap-2 transition hover:text-gold"
              >
                ✉️ {contact.email}
              </a>
            </li>
            <li className="pt-1 text-cream-dim/70">{t.footer.localOnly}</li>
          </ul>
        </div>
      </div>

      <div className="container-max mt-10 flex flex-col items-center justify-between gap-3 border-t border-gold/10 pt-6 text-xs text-cream-dim/60 sm:flex-row">
        <p>
          © {year} Machita. {t.footer.rights}
        </p>
        <p>{t.footer.madeWith}</p>
      </div>
    </footer>
  )
}
