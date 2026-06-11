import ProductCard from './ProductCard.jsx'
import { useReveal } from '../hooks/useReveal.js'
import { useLang } from '../context/LanguageContext.jsx'
import { useContent } from '../context/ContentContext.jsx'

export default function Products() {
  const scope = useReveal({ stagger: 0.1 })
  const { t } = useLang()
  const { content } = useContent()

  return (
    <section id="products" ref={scope} className="section-pad">
      <div className="container-max">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <span className="eyebrow reveal">{t.products.eyebrow}</span>
          <h2 className="reveal font-display text-4xl font-bold text-cream sm:text-5xl">
            {t.products.heading1}
            <span className="text-gold">{t.products.heading2}</span>
          </h2>
          <p className="reveal mt-4 text-cream-dim">{t.products.sub}</p>
        </div>

        <div className="mx-auto grid max-w-3xl grid-cols-1 gap-6 sm:grid-cols-2">
          {content.products
            .filter((p) => p.enabled !== false)
            .map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
        </div>
      </div>
    </section>
  )
}
