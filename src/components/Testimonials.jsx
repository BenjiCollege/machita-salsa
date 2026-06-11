import { useReveal } from '../hooks/useReveal.js'

const testimonials = [
  { quote: 'The perfect crunch and heat.', author: 'Local regular' },
  { quote: 'I put it on everything.', author: 'Repeat customer' },
  { quote: 'Better than regular hot sauce.', author: 'New convert' },
]

export default function Testimonials() {
  const scope = useReveal({ stagger: 0.12 })

  return (
    <section ref={scope} className="section-pad">
      <div className="container-max">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <span className="eyebrow reveal">Lo que dicen</span>
          <h2 className="reveal font-display text-4xl font-bold text-cream sm:text-5xl">
            Loved by the <span className="text-gold">locals</span>
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map((t) => (
            <figure
              key={t.quote}
              className="reveal card flex flex-col gap-4 p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-gold/40"
            >
              <div className="text-gold" aria-hidden>
                ★★★★★
              </div>
              <blockquote className="font-display text-xl italic leading-snug text-cream">
                “{t.quote}”
              </blockquote>
              <figcaption className="mt-auto text-sm font-medium uppercase tracking-wide text-cream-dim">
                — {t.author}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
