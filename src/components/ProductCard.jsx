import { useState } from 'react'
import JarMockup from './JarMockup.jsx'
import QuantitySelector from './QuantitySelector.jsx'
import { CartIcon, WhatsAppIcon } from './Icons.jsx'
import { useCart } from '../context/CartContext.jsx'
import { useLang } from '../context/LanguageContext.jsx'
import { useContent } from '../context/ContentContext.jsx'
import { formatPrice } from '../lib/format.js'
import { buildQuickOrderMessage, buildWhatsAppUrl } from '../lib/whatsapp.js'

export default function ProductCard({ product }) {
  const { addItem } = useCart()
  const { lang, t } = useLang()
  const { content } = useContent()
  const [qty, setQty] = useState(1)
  const [imgOk, setImgOk] = useState(true)

  const badgeColor =
    product.accent === 'chile'
      ? 'bg-chile text-white'
      : 'bg-gold text-charcoal-900'

  const quickUrl = buildWhatsAppUrl(
    content.contact.whatsappNumber,
    buildQuickOrderMessage(product, qty, lang),
  )

  return (
    <article className="reveal card group flex flex-col overflow-hidden transition-all duration-300 hover:-translate-y-1.5 hover:border-gold/40 hover:shadow-2xl hover:shadow-black/40">
      {/* Image / mockup */}
      <div className="relative aspect-square overflow-hidden bg-gradient-to-b from-charcoal-700 to-charcoal-900">
        {product.badge?.[lang] && (
          <span
            className={`absolute left-3 top-3 z-10 rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wide ${badgeColor}`}
          >
            {product.badge[lang]}
          </span>
        )}

        {imgOk && product.image ? (
          <img
            src={product.image}
            alt={`${product.name} ${product.size}`}
            loading="lazy"
            decoding="async"
            onError={() => setImgOk(false)}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center p-6">
            <JarMockup
              accent={product.accent}
              className="h-full w-auto transition-transform duration-500 group-hover:scale-105"
            />
          </div>
        )}
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-baseline justify-between gap-2">
          <h3 className="font-display text-xl font-bold text-cream">
            {product.name}
          </h3>
          <span className="text-sm font-medium text-cream-dim">
            {product.size}
          </span>
        </div>

        <p className="mt-2 flex-1 text-sm leading-relaxed text-cream-dim">
          {product.description[lang]}
        </p>

        <div className="mt-4 flex items-center justify-between">
          <span className="font-display text-2xl font-bold text-gold">
            {formatPrice(product.price)}
          </span>
          <QuantitySelector value={qty} onChange={setQty} />
        </div>

        <div className="mt-4 flex flex-col gap-2">
          <button
            type="button"
            onClick={() => addItem(product, qty)}
            className="btn-primary w-full"
          >
            <CartIcon width={18} height={18} /> {t.products.addToCart}
          </button>
          <a
            href={quickUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline w-full"
          >
            <WhatsAppIcon /> {t.products.quickOrder}
          </a>
        </div>
      </div>
    </article>
  )
}
