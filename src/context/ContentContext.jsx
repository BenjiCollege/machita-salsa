import { createContext, useContext, useEffect, useState } from 'react'
import { defaultContent } from '../data/defaultContent.js'

export const ContentContext = createContext(null)

export const DRAFT_KEY = 'machita-content-draft-v2'

// Merge an override over the defaults, section by section. Arrays
// (products, testimonials) are replaced wholesale; objects are spread so a
// partial override never loses fields added in newer code.
export function mergeContent(base, override) {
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

export function readDraft() {
  try {
    const raw = localStorage.getItem(DRAFT_KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

export function ContentProvider({ children }) {
  const [content, setContent] = useState(() =>
    mergeContent(defaultContent, readDraft()),
  )

  // Layering: bundled defaults ← published /content.json ← local admin draft.
  useEffect(() => {
    let alive = true
    fetch('/content.json')
      .then((r) => (r.ok ? r.json() : null))
      .then((published) => {
        if (!alive || !published) return
        let next = mergeContent(defaultContent, published)
        const draft = readDraft()
        if (draft) next = mergeContent(next, draft)
        setContent(next)
      })
      .catch(() => {
        /* offline / missing file — defaults already applied */
      })
    return () => {
      alive = false
    }
  }, [])

  return (
    <ContentContext.Provider value={{ content, setContent }}>
      {children}
    </ContentContext.Provider>
  )
}

export function useContent() {
  const ctx = useContext(ContentContext)
  if (!ctx) throw new Error('useContent must be used within a ContentProvider')
  return ctx
}
