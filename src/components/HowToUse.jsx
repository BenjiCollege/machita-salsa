import { useState } from 'react'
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

// Image filenames in /public/uses — order matches t.howto.items.
const useCases = [
  { key: 'tacos', icon: TacoIcon },
  { key: 'eggs', icon: EggIcon },
  { key: 'pizza', icon: PizzaIcon },
  { key: 'ramen', icon: RamenIcon },
  { key: 'grilled-meats', icon: MeatIcon },
  { key: 'avocado-toast', icon: ToastIcon },
  { key: 'rice-bowls', icon: BowlIcon },
]

function UseCard({ icon: Icon, imgSrc, label, note }) {
  const [imgOk, setImgOk] = useState(true)

  return (
    <div className="reveal card group flex flex-col overflow-hidden transition-all duration-300 hover:-translate-y-1.5 hover:border-gold/40 hover:shadow-2xl hover:shadow-black/30">
      {imgOk ? (
        <div className="relative aspect-[4/3] overflow-hidden">
          <img
            src={imgSrc}
            alt={label}
            loading="lazy"
            decoding="async"
            onError={() => setImgOk(false)}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
        </div>
      ) : (
        <div className="flex aspect-[4/3] items-center justify-center bg-gradient-to-b from-charcoal-700 to-charcoal-900">
          <span className="flex h-16 w-16 items-center justify-center rounded-full bg-chile/15 text-gold transition-colors duration-300 group-hover:bg-chile/30">
            <Icon width={32} height={32} />
          </span>
        </div>
      )}

      <div className="flex flex-1 flex-col gap-1 p-4 text-center">
        <span className="font-display text-base font-semibold text-cream">
          {label}
        </span>
        <span className="text-xs leading-snug text-cream-dim">{note}</span>
      </div>
    </div>
  )
}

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

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {t.howto.items.map(({ label, note }, i) => (
            <UseCard
              key={useCases[i].key}
              icon={useCases[i].icon}
              imgSrc={`/uses/${useCases[i].key}.jpg`}
              label={label}
              note={note}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
