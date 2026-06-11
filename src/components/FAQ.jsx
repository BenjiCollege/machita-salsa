import { useState } from 'react'
import { useReveal } from '../hooks/useReveal.js'
import { useLang } from '../context/LanguageContext.jsx'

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
  const { t } = useLang()
  const [openIdx, setOpenIdx] = useState(0)

  return (
    <section id="faq" ref={scope} className="section-pad bg-charcoal-900/40">
      <div className="container-max max-w-3xl">
        <div className="mb-12 text-center">
          <span className="eyebrow reveal">{t.faq.eyebrow}</span>
          <h2 className="reveal font-display text-4xl font-bold text-cream sm:text-5xl">
            {t.faq.heading}
          </h2>
        </div>

        <div className="space-y-3">
          {t.faq.items.map((faq, i) => (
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
            <strong className="font-semibold text-gold">
              {t.faq.allergyTitle}
            </strong>{' '}
            {t.faq.allergyBody}
          </p>
        </div>
      </div>
    </section>
  )
}
