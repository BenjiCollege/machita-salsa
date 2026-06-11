import { useReveal } from '../hooks/useReveal.js'
import { useLang } from '../context/LanguageContext.jsx'

export default function DeliveryNotice() {
  const scope = useReveal()
  const { t } = useLang()

  return (
    <section ref={scope} className="px-5 py-10 sm:px-8">
      <div className="container-max">
        <div className="reveal card flex flex-col items-center gap-4 border-gold/25 bg-gradient-to-r from-chile/15 via-charcoal-700/60 to-chile/15 px-6 py-8 text-center sm:flex-row sm:text-left">
          <span className="text-4xl" aria-hidden>
            📍
          </span>
          <div>
            <h3 className="font-display text-xl font-bold text-gold">
              {t.delivery.heading}
            </h3>
            <p className="mt-1 text-sm leading-relaxed text-cream-dim">
              {t.delivery.body}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
