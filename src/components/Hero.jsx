import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import JarMockup from './JarMockup.jsx'
import BrandLogo from './BrandLogo.jsx'
import RichText from './RichText.jsx'
import { WhatsAppIcon } from './Icons.jsx'
import { useLang } from '../context/LanguageContext.jsx'
import { useContent } from '../context/ContentContext.jsx'
import { buildWhatsAppUrl } from '../lib/whatsapp.js'

export default function Hero() {
  const root = useRef(null)
  const [logoOk, setLogoOk] = useState(true)
  const { lang, t } = useLang()
  const { content } = useContent()

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches

    const ctx = gsap.context(() => {
      if (!prefersReduced) {
        // Hero text fade-in (staggered)
        gsap.from('[data-hero]', {
          opacity: 0,
          y: 28,
          duration: 0.9,
          ease: 'power3.out',
          stagger: 0.14,
          delay: 0.15,
        })
        // Logo floats in, then loops via the CSS animation
        gsap.from('[data-jar]', {
          opacity: 0,
          y: 40,
          scale: 0.92,
          duration: 1.1,
          ease: 'power3.out',
          delay: 0.3,
        })
      }
    }, root)

    return () => ctx.revert()
  }, [])

  const generalWhatsApp = buildWhatsAppUrl(
    content.contact.whatsappNumber,
    t.hero.whatsappGreeting,
  )

  return (
    <section
      ref={root}
      id="top"
      className="relative overflow-hidden px-5 pb-16 pt-32 sm:px-8 md:pb-24 md:pt-40"
    >
      <div className="container-max grid items-center gap-12 md:grid-cols-2">
        {/* Copy */}
        <div className="text-center md:text-left">
          <span data-hero className="eyebrow">
            {t.hero.eyebrow}
          </span>

          <h1
            data-hero
            className="font-display text-6xl font-extrabold leading-none text-gold sm:text-7xl md:text-8xl"
          >
            Machita
          </h1>

          <p
            data-hero
            className="mt-4 font-display text-xl italic text-cream sm:text-2xl"
          >
            Hecha con fuego. Hecha con fuerza.
          </p>

          <RichText
            data-hero
            html={content.hero.description[lang]}
            className="mx-auto mt-5 max-w-md text-base leading-relaxed text-cream-dim md:mx-0"
          />

          <div
            data-hero
            className="mt-8 flex flex-col items-center gap-3 sm:flex-row md:justify-start"
          >
            <a href="#products" className="btn-primary w-full sm:w-auto">
              {t.hero.orderNow}
            </a>
            <a
              href={generalWhatsApp}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp w-full sm:w-auto"
            >
              <WhatsAppIcon /> {t.hero.orderWhatsApp}
            </a>
          </div>

          <p
            data-hero
            className="mt-5 text-xs uppercase tracking-[0.25em] text-cream-dim/70"
          >
            {t.hero.badge}
          </p>
        </div>

        {/* Animated brand logo */}
        <div className="flex justify-center md:justify-end">
          <div data-jar className="relative">
            <div className="absolute inset-0 -z-10 scale-110 rounded-full bg-chile/25 blur-3xl" />
            {logoOk ? (
              <BrandLogo
                alt="Machita — Salsa Macha. Hecha con fuego, hecha con fuerza."
                onUnavailable={() => setLogoOk(false)}
                className="aspect-square h-[22rem] w-[22rem] animate-float rounded-full object-cover drop-shadow-2xl sm:h-[28rem] sm:w-[28rem]"
              />
            ) : (
              <JarMockup className="h-[22rem] w-auto animate-float drop-shadow-2xl sm:h-[26rem]" />
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
