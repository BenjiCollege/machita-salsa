import { useReveal } from '../hooks/useReveal.js'
import { useLang } from '../context/LanguageContext.jsx'
import { useContent } from '../context/ContentContext.jsx'
import RichText from './RichText.jsx'

export default function BrandStory() {
  const scope = useReveal()
  const { lang, t } = useLang()
  const { content } = useContent()

  return (
    <section id="story" ref={scope} className="section-pad">
      <div className="container-max grid items-center gap-12 md:grid-cols-5">
        {/* Decorative panel */}
        <div className="reveal md:col-span-2">
          <div className="card relative aspect-[4/5] overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-chile/30 via-charcoal-700 to-charcoal-900" />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <div className="mx-auto mb-4 flex h-28 w-28 items-center justify-center rounded-full border-2 border-gold/70 font-display text-3xl font-bold text-gold">
                  est.
                </div>
                <p className="px-8 font-display text-lg italic text-cream">
                  {t.story.quote}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Copy */}
        <div className="md:col-span-3">
          <span className="eyebrow reveal">{t.story.eyebrow}</span>
          <h2 className="reveal font-display text-4xl font-bold text-cream sm:text-5xl">
            {t.story.heading1}
            <span className="text-gold">{t.story.heading2}</span>
          </h2>
          <div className="mt-6 space-y-4 text-base leading-relaxed text-cream-dim">
            <RichText className="reveal" html={content.story.p1[lang]} />
            <RichText className="reveal" html={content.story.p2[lang]} />
            <p className="reveal font-display text-xl italic text-gold">
              {t.story.tagline}
            </p>
          </div>

          <div className="reveal mt-8 flex flex-wrap gap-3 text-sm">
            {t.story.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-gold/25 bg-charcoal-700/50 px-4 py-1.5 text-cream-dim"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
