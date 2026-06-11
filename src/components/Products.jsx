import ProductCard from './ProductCard.jsx'
import { products } from '../data/products.js'
import { useReveal } from '../hooks/useReveal.js'

export default function Products() {
  const scope = useReveal({ stagger: 0.1 })

  return (
    <section id="products" ref={scope} className="section-pad">
      <div className="container-max">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <span className="eyebrow reveal">La colección</span>
          <h2 className="reveal font-display text-4xl font-bold text-cream sm:text-5xl">
            Choose your <span className="text-gold">fire</span>
          </h2>
          <p className="reveal mt-4 text-cream-dim">
            Small-batch jars, toasted by hand. Add to cart for online checkout,
            or send a quick order straight to WhatsApp.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </div>
    </section>
  )
}
