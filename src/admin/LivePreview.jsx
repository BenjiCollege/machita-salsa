import { LanguageContext } from '../context/LanguageContext.jsx'
import { ContentContext } from '../context/ContentContext.jsx'
import { translations } from '../i18n/translations.js'
import Hero from '../components/Hero.jsx'
import BrandStory from '../components/BrandStory.jsx'
import Products from '../components/Products.jsx'
import HowToUse from '../components/HowToUse.jsx'
import DeliveryNotice from '../components/DeliveryNotice.jsx'
import Testimonials from '../components/Testimonials.jsx'
import FAQ from '../components/FAQ.jsx'
import Footer from '../components/Footer.jsx'

// Renders the real site sections with the draft content injected, in the
// chosen preview language and theme. Wrapped pointer-events-none by the caller
// so clicks don't trigger the cart/navigation.
export default function LivePreview({ content, lang, theme }) {
  const langValue = {
    lang,
    setLang: () => {},
    toggleLang: () => {},
    t: translations[lang],
  }

  return (
    <div className={theme === 'dark' ? 'dark' : ''}>
      <div className="admin-preview bg-charcoal-800 text-cream">
        <LanguageContext.Provider value={langValue}>
          <ContentContext.Provider value={{ content, setContent: () => {} }}>
            <Hero />
            <BrandStory />
            <Products />
            <HowToUse />
            <DeliveryNotice />
            <Testimonials />
            <FAQ />
            <Footer />
          </ContentContext.Provider>
        </LanguageContext.Provider>
      </div>
    </div>
  )
}
