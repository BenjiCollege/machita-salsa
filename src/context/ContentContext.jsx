import { createContext, useContext, useEffect, useState } from 'react'
import { defaultContent } from '../data/defaultContent.js'

const ContentContext = createContext(null)

// Merge the published content.json over the bundled defaults, section by
// section. Arrays (products, testimonials) are replaced wholesale; objects are
// spread so a partial file never loses fields added in newer code.
function mergeContent(base, override) {
  if (!override || typeof override !== 'object') return base
  return {
    contact: { ...base.contact, ...(override.contact || {}) },
    hero: { ...base.hero, ...(override.hero || {}) },
    story: { ...base.story, ...(override.story || {}) },
    testimonials: Array.isArray(override.testimonials)
      ? override.testimonials
      : base.testimonials,
    products: Array.isArray(override.products)
      ? override.products
      : base.products,
  }
}

export function ContentProvider({ children }) {
  const [content, setContent] = useState(defaultContent)

  // Load public/content.json at runtime so the site can be updated by editing
  // that one file and redeploying — no rebuild of the app logic needed.
  useEffect(() => {
    let alive = true
    fetch('/content.json')
      .then((r) => (r.ok ? r.json() : null))
      .then((published) => {
        if (alive && published) setContent(mergeContent(defaultContent, published))
      })
      .catch(() => {
        /* offline / missing file — bundled defaults already applied */
      })
    return () => {
      alive = false
    }
  }, [])

  return (
    <ContentContext.Provider value={{ content }}>
      {children}
    </ContentContext.Provider>
  )
}

export function useContent() {
  const ctx = useContext(ContentContext)
  if (!ctx) throw new Error('useContent must be used within a ContentProvider')
  return ctx
}
