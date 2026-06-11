import { createContext, useContext, useEffect, useState } from 'react'
import { translations } from '../i18n/translations.js'

export const LanguageContext = createContext(null)

const STORAGE_KEY = 'machita-lang'

// Saved choice wins; otherwise auto-detect Spanish browsers, default English.
function getInitial() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved === 'en' || saved === 'es') return saved
  } catch {
    /* private mode */
  }
  return (navigator.language || '').toLowerCase().startsWith('es') ? 'es' : 'en'
}

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(getInitial)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, lang)
    } catch {
      /* ignore */
    }
    // Keep SEO-relevant attributes in sync with the active language.
    document.documentElement.lang = lang
    document.title = translations[lang].meta.title
    const desc = document.querySelector('meta[name="description"]')
    if (desc) desc.setAttribute('content', translations[lang].meta.description)
  }, [lang])

  const value = {
    lang,
    setLang,
    toggleLang: () => setLang((l) => (l === 'en' ? 'es' : 'en')),
    t: translations[lang],
  }

  return (
    <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
  )
}

export function useLang() {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useLang must be used within a LanguageProvider')
  return ctx
}
