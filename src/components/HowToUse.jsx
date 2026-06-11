import { useReveal } from '../hooks/useReveal.js'
import { useLang } from '../context/LanguageContext.jsx'
import {
  TacoIcon,
  EggIcon,
  PizzaIcon,
  RamenIcon,
  MeatIcon,
  ToastIcon,
  BowlIcon,
} from './Icons.jsx'

const icons = [TacoIcon, EggIcon, PizzaIcon, RamenIcon, MeatIcon, ToastIcon, BowlIcon]

export default function HowToUse() {
  const scope = useReveal({ stagger: 0.07 })
  const { t } = useLang()

  return (
    <section
      id="how-to-use"
      ref={scope}
      className="section-pad bg-charcoal-900/40"
    >
      <div className="container-max">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <span className="eyebrow reveal">{t.howto.eyebrow}</span>
          <h2 className="reveal font-display text-4xl font-bold text-cream sm:text-5xl">
            {t.howto.heading1}
            <span className="text-gold">{t.howto.heading2}</span>
          </h2>
          <p className="reveal mt-4 text-cream-dim">{t.howto.sub}</p>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-7">
          {t.howto.items.map(({ label, note }, i) => {
            const Icon = icons[i]
            return (
              <div
                key={label}
                className="reveal card group flex flex-col items-center gap-3 p-5 text-center transition-all duration-300 hover:-translate-y-1.5 hover:border-gold/40"
              >
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-chile/15 text-gold transition-colors duration-300 group-hover:bg-chile/30">
                  <Icon width={28} height={28} />
                </span>
                <span className="font-display text-base font-semibold text-cream">
                  {label}
                </span>
                <span className="text-xs leading-snug text-cream-dim">
                  {note}
                </span>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
