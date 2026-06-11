import { useReveal } from '../hooks/useReveal.js'
import {
  TacoIcon,
  EggIcon,
  PizzaIcon,
  RamenIcon,
  MeatIcon,
  ToastIcon,
  BowlIcon,
} from './Icons.jsx'

const uses = [
  { icon: TacoIcon, label: 'Tacos', note: 'A spoonful over carne or veggies.' },
  { icon: EggIcon, label: 'Eggs', note: 'Drizzle on fried or scrambled.' },
  { icon: PizzaIcon, label: 'Pizza', note: 'The crunchy upgrade slice needs.' },
  { icon: RamenIcon, label: 'Ramen', note: 'Stir in for depth and heat.' },
  { icon: MeatIcon, label: 'Grilled meats', note: 'Finish steak, chicken, pork.' },
  { icon: ToastIcon, label: 'Avocado toast', note: 'Smash, spoon, devour.' },
  { icon: BowlIcon, label: 'Rice bowls', note: 'Top grains and beans.' },
]

export default function HowToUse() {
  const scope = useReveal({ stagger: 0.07 })

  return (
    <section
      id="how-to-use"
      ref={scope}
      className="section-pad bg-charcoal-900/40"
    >
      <div className="container-max">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <span className="eyebrow reveal">Pon Machita en todo</span>
          <h2 className="reveal font-display text-4xl font-bold text-cream sm:text-5xl">
            Put it on <span className="text-gold">everything</span>
          </h2>
          <p className="reveal mt-4 text-cream-dim">
            Salsa macha is the finishing touch. A little crunch, a little heat —
            and suddenly everything tastes better.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-7">
          {uses.map(({ icon: Icon, label, note }) => (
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
              <span className="text-xs leading-snug text-cream-dim">{note}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
