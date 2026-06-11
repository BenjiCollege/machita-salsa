import { useReveal } from '../hooks/useReveal.js'
import { useLang } from '../context/LanguageContext.jsx'
import { useContent } from '../context/ContentContext.jsx'

export default function Testimonials() {
  const scope = useReveal({ stagger: 0.12 })
  const { lang, t } = useLang()
  const { content } = useContent()

  return (
    <section ref={scope} className="section-pad">
      <div className="container-max">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <span className="eyebrow reveal">{t.testimonials.eyebrow}</span>
          <h2 className="reveal font-display text-4xl font-bold text-cream sm:text-5xl">
            {t.testimonials.heading1}
            <span className="text-gold">{t.testimonials.heading2}</span>
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {content.testimonials
            .filter((item) => item.enabled !== false)
            .map((item, i) => (
            <figure
              key={i}
              className="reveal card flex flex-col gap-4 p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-gold/40"
            >
              <div className="text-gold" aria-hidden>
                ★★★★★
              </div>
              <blockquote className="font-display text-xl italic leading-snug text-cream">
                “{item.quote[lang]}”
              </blockquote>
              <figcaption className="mt-auto text-sm font-medium uppercase tracking-wide text-cream-dim">
                — {item.author[lang]}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
