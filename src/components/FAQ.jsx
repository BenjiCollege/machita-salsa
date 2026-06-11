import { useState } from 'react'
import { useReveal } from '../hooks/useReveal.js'

const faqs = [
  {
    q: 'What is salsa macha?',
    a: 'Salsa macha is a rich Mexican chile oil condiment made by toasting dried chiles with garlic, nuts and seeds, then blending them into a deeply flavorful, crunchy oil. Unlike a watery hot sauce, it’s textured, nutty and savory.',
  },
  {
    q: 'Is it spicy?',
    a: 'Our Original has a warm, balanced heat that most people love. Extra Fuego is noticeably hotter for those who want more fire. Both lead with flavor, not just heat.',
  },
  {
    q: 'Does it contain nuts?',
    a: 'Yes. Machita may contain peanuts, sesame seeds, tree nuts and garlic. Please see the allergy notice below and contact us before ordering if you have allergies.',
  },
  {
    q: 'How long does it last?',
    a: 'Stored in a cool, dry place or the fridge and using a clean spoon, an opened jar keeps its quality for several weeks. The oil naturally preserves the chiles, but because we use no preservatives, refrigeration is recommended.',
  },
  {
    q: 'Do you offer local delivery?',
    a: 'Yes — Machita is currently available for local orders only, with drop-off and pickup options. Availability may vary, and we’ll confirm timing with you when you order.',
  },
  {
    q: 'Can I order through WhatsApp?',
    a: 'Absolutely. Use the “Order on WhatsApp” buttons or the cart’s WhatsApp option and your full order summary is sent to us in one tap.',
  },
  {
    q: 'Can I pay online?',
    a: 'Yes. You can check out and pay securely online with card via Stripe, or arrange payment directly when ordering through WhatsApp.',
  },
]

function Item({ faq, open, onToggle }) {
  return (
    <div className="reveal card overflow-hidden">
      <button
        type="button"
        onClick={onToggle}
        className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
        aria-expanded={open}
      >
        <span className="font-display text-lg font-semibold text-cream">
          {faq.q}
        </span>
        <span
          className={`shrink-0 text-2xl text-gold transition-transform duration-300 ${
            open ? 'rotate-45' : ''
          }`}
          aria-hidden
        >
          +
        </span>
      </button>
      <div
        className={`grid transition-all duration-300 ease-out ${
          open ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
        }`}
      >
        <div className="overflow-hidden">
          <p className="px-5 pb-5 text-sm leading-relaxed text-cream-dim">
            {faq.a}
          </p>
        </div>
      </div>
    </div>
  )
}

export default function FAQ() {
  const scope = useReveal({ stagger: 0.06 })
  const [openIdx, setOpenIdx] = useState(0)

  return (
    <section id="faq" ref={scope} className="section-pad bg-charcoal-900/40">
      <div className="container-max max-w-3xl">
        <div className="mb-12 text-center">
          <span className="eyebrow reveal">Preguntas</span>
          <h2 className="reveal font-display text-4xl font-bold text-cream sm:text-5xl">
            Frequently asked
          </h2>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <Item
              key={faq.q}
              faq={faq}
              open={openIdx === i}
              onToggle={() => setOpenIdx(openIdx === i ? -1 : i)}
            />
          ))}
        </div>

        {/* Allergy notice */}
        <div className="reveal mt-8 rounded-2xl border border-chile/40 bg-chile/10 px-5 py-4">
          <p className="text-sm leading-relaxed text-cream">
            <strong className="font-semibold text-gold">⚠️ Allergy notice:</strong>{' '}
            Machita may contain peanuts, sesame seeds, tree nuts, and garlic.
            Customers with allergies should contact the seller before ordering.
          </p>
        </div>
      </div>
    </section>
  )
}
