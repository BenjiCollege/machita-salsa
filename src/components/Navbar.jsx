import { useEffect, useState } from 'react'
import { useCart } from '../context/CartContext.jsx'
import { useTheme } from '../context/ThemeContext.jsx'
import { useLang } from '../context/LanguageContext.jsx'
import { CartIcon, MoonIcon, SunIcon } from './Icons.jsx'
import BrandLogo from './BrandLogo.jsx'

export default function Navbar() {
  const { count, openCart } = useCart()
  const { theme, toggleTheme } = useTheme()
  const { lang, toggleLang, t } = useLang()
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const links = [
    { href: '#products', label: t.nav.shop },
    { href: '#story', label: t.nav.story },
    { href: '#how-to-use', label: t.nav.howto },
    { href: '#faq', label: t.nav.faq },
  ]

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'border-b border-gold/10 bg-charcoal-900/85 backdrop-blur-md'
          : 'bg-transparent'
      }`}
    >
      <nav className="container-max flex items-center justify-between px-5 py-4 sm:px-8">
        <a href="#top" className="flex items-center gap-2.5">
          <BrandLogo
            alt="Machita"
            className="h-9 w-9 rounded-full object-cover ring-1 ring-gold/30"
          />
          <span className="hidden font-display text-2xl font-bold tracking-wide text-gold xs:inline sm:inline">
            Machita
          </span>
        </a>

        <ul className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="text-sm font-medium text-cream-dim transition-colors hover:text-gold"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleLang}
            className="flex h-10 items-center justify-center rounded-full border border-gold/30 px-3 text-xs font-bold uppercase tracking-wider text-gold transition hover:border-gold hover:bg-gold/10"
            aria-label={lang === 'en' ? 'Cambiar a español' : 'Switch to English'}
            title={lang === 'en' ? 'Español' : 'English'}
          >
            {lang === 'en' ? 'ES' : 'EN'}
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/30 text-gold transition hover:border-gold hover:bg-gold/10"
            aria-label={
              theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'
            }
            title={theme === 'dark' ? 'Light mode' : 'Dark mode'}
          >
            {theme === 'dark' ? (
              <SunIcon width={18} height={18} />
            ) : (
              <MoonIcon width={18} height={18} />
            )}
          </button>

          <button
            type="button"
            onClick={openCart}
            className="relative flex items-center gap-2 rounded-full border border-gold/30 px-4 py-2 text-gold transition hover:border-gold hover:bg-gold/10"
            aria-label={t.cart.open}
          >
            <CartIcon width={20} height={20} />
            <span className="hidden text-sm font-semibold sm:inline">
              {t.nav.cart}
            </span>
            {count > 0 && (
              <span className="absolute -right-1.5 -top-1.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-chile px-1 text-xs font-bold text-white">
                {count}
              </span>
            )}
          </button>
        </div>
      </nav>
    </header>
  )
}
