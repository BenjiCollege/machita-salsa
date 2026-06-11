import { useEffect, useMemo, useRef, useState } from 'react'
import { ADMIN_PASSCODE } from '../config.js'
import {
  useContent,
  mergeContent,
  DRAFT_KEY,
} from '../context/ContentContext.jsx'
import { defaultContent } from '../data/defaultContent.js'
import BrandLogo from '../components/BrandLogo.jsx'

// ─────────────────────────────────────────────────────────────────────────────
//  Machita Admin — edit texts, socials and products; upload product images.
//
//  How publishing works (static site, no backend):
//    1. Edit fields below. "Save draft" stores changes on THIS device and
//       previews them live on the site.
//    2. "Download content.json" exports everything (uploaded images are
//       embedded in the file).
//    3. Replace public/content.json in the project with the downloaded file
//       and redeploy — the changes go live for everyone.
//
//  The passcode is a convenience gate, not security: this page can only
//  create a local draft; it cannot modify the live site by itself.
// ─────────────────────────────────────────────────────────────────────────────

const MAX_IMAGE_PX = 800

// Resize an uploaded image on a canvas and return a JPEG data URL small
// enough to embed in content.json.
function fileToDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onerror = () => reject(new Error('Could not read file'))
    reader.onload = () => {
      const img = new Image()
      img.onerror = () => reject(new Error('Not a valid image'))
      img.onload = () => {
        const scale = Math.min(1, MAX_IMAGE_PX / Math.max(img.width, img.height))
        const w = Math.round(img.width * scale)
        const h = Math.round(img.height * scale)
        const canvas = document.createElement('canvas')
        canvas.width = w
        canvas.height = h
        const ctx = canvas.getContext('2d')
        ctx.fillStyle = '#16110f'
        ctx.fillRect(0, 0, w, h)
        ctx.drawImage(img, 0, 0, w, h)
        resolve(canvas.toDataURL('image/jpeg', 0.85))
      }
      img.src = reader.result
    }
    reader.readAsDataURL(file)
  })
}

/* ── Small form primitives ─────────────────────────────────────────────── */

const inputCls =
  'w-full rounded-xl border border-gold/20 bg-charcoal-900/60 px-3 py-2 text-sm text-cream placeholder:text-cream-dim/50 outline-none transition focus:border-gold'

function Field({ label, value, onChange, textarea }) {
  const Tag = textarea ? 'textarea' : 'input'
  return (
    <label className="block">
      <span className="mb-1 block text-xs font-semibold uppercase tracking-wider text-cream-dim">
        {label}
      </span>
      <Tag
        className={`${inputCls} ${textarea ? 'min-h-20 resize-y' : ''}`}
        value={value}
        rows={textarea ? 3 : undefined}
        onChange={(e) => onChange(e.target.value)}
      />
    </label>
  )
}

function BilingualField({ label, value, onChange, textarea }) {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      <Field
        label={`${label} (EN)`}
        value={value.en}
        textarea={textarea}
        onChange={(v) => onChange({ ...value, en: v })}
      />
      <Field
        label={`${label} (ES)`}
        value={value.es}
        textarea={textarea}
        onChange={(v) => onChange({ ...value, es: v })}
      />
    </div>
  )
}

function Section({ title, children }) {
  return (
    <section className="card p-6">
      <h2 className="mb-5 font-display text-xl font-bold text-gold">{title}</h2>
      <div className="space-y-4">{children}</div>
    </section>
  )
}

/* ── Product editor ────────────────────────────────────────────────────── */

function ProductEditor({ product, onChange }) {
  const fileRef = useRef(null)
  const [imgError, setImgError] = useState('')

  const handleUpload = async (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    setImgError('')
    try {
      const dataUrl = await fileToDataUrl(file)
      onChange({ ...product, image: dataUrl })
    } catch (err) {
      setImgError(err.message)
    } finally {
      e.target.value = ''
    }
  }

  return (
    <div className="rounded-xl border border-gold/15 bg-charcoal-900/30 p-4">
      <div className="flex flex-col gap-4 sm:flex-row">
        {/* Image */}
        <div className="flex w-full shrink-0 flex-col items-center gap-2 sm:w-36">
          <div className="flex h-32 w-32 items-center justify-center overflow-hidden rounded-xl border border-gold/20 bg-charcoal-900/60">
            {product.image ? (
              <img
                src={product.image}
                alt={product.name}
                className="h-full w-full object-cover"
                onError={(e) => (e.currentTarget.style.opacity = 0.15)}
              />
            ) : (
              <span className="px-2 text-center text-xs text-cream-dim/60">
                No image
              </span>
            )}
          </div>
          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            className="btn-outline !px-4 !py-1.5 text-xs"
          >
            Upload image
          </button>
          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handleUpload}
          />
          {imgError && (
            <p className="text-center text-xs text-chile-light">{imgError}</p>
          )}
        </div>

        {/* Fields */}
        <div className="flex-1 space-y-3">
          <div className="grid gap-3 sm:grid-cols-3">
            <Field
              label="Name"
              value={product.name}
              onChange={(v) => onChange({ ...product, name: v })}
            />
            <Field
              label="Size"
              value={product.size}
              onChange={(v) => onChange({ ...product, size: v })}
            />
            <label className="block">
              <span className="mb-1 block text-xs font-semibold uppercase tracking-wider text-cream-dim">
                Price (USD)
              </span>
              <input
                type="number"
                min="0"
                step="0.5"
                className={inputCls}
                value={product.price}
                onChange={(e) =>
                  onChange({ ...product, price: Number(e.target.value) || 0 })
                }
              />
            </label>
          </div>
          <BilingualField
            label="Badge"
            value={product.badge}
            onChange={(v) => onChange({ ...product, badge: v })}
          />
          <BilingualField
            label="Description"
            textarea
            value={product.description}
            onChange={(v) => onChange({ ...product, description: v })}
          />
        </div>
      </div>
    </div>
  )
}

/* ── Dashboard ─────────────────────────────────────────────────────────── */

export default function AdminDashboard() {
  const { content, setContent } = useContent()
  const [authed, setAuthed] = useState(
    () => sessionStorage.getItem('machita-admin') === '1',
  )
  const [pass, setPass] = useState('')
  const [passError, setPassError] = useState(false)
  const [draft, setDraft] = useState(() => structuredClone(content))
  const [savedAt, setSavedAt] = useState(null)

  // Keep search engines away from the dashboard.
  useEffect(() => {
    document.title = 'Machita · Admin'
    const meta = document.createElement('meta')
    meta.name = 'robots'
    meta.content = 'noindex, nofollow'
    document.head.appendChild(meta)
    return () => meta.remove()
  }, [])

  // Adopt published content once it loads (only before any edits).
  const dirty = useMemo(
    () => JSON.stringify(draft) !== JSON.stringify(content),
    [draft, content],
  )
  useEffect(() => {
    if (!dirty) setDraft(structuredClone(content))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [content])

  const login = (e) => {
    e.preventDefault()
    if (pass === ADMIN_PASSCODE) {
      sessionStorage.setItem('machita-admin', '1')
      setAuthed(true)
    } else {
      setPassError(true)
    }
  }

  const set = (section, value) => setDraft((d) => ({ ...d, [section]: value }))

  const saveDraft = () => {
    const next = mergeContent(defaultContent, draft)
    localStorage.setItem(DRAFT_KEY, JSON.stringify(next))
    setContent(next) // live preview on this device
    setSavedAt(new Date().toLocaleTimeString())
  }

  const discardDraft = () => {
    localStorage.removeItem(DRAFT_KEY)
    window.location.reload()
  }

  const download = () => {
    const next = mergeContent(defaultContent, draft)
    const blob = new Blob([JSON.stringify(next, null, 2)], {
      type: 'application/json',
    })
    const a = document.createElement('a')
    a.href = URL.createObjectURL(blob)
    a.download = 'content.json'
    a.click()
    URL.revokeObjectURL(a.href)
  }

  /* ── Passcode gate ── */
  if (!authed) {
    return (
      <main className="flex min-h-screen items-center justify-center px-5">
        <form onSubmit={login} className="card w-full max-w-sm p-8 text-center">
          <BrandLogo
            alt="Machita"
            className="mx-auto h-20 w-20 rounded-full object-cover"
          />
          <h1 className="mt-4 font-display text-2xl font-bold text-gold">
            Machita Admin
          </h1>
          <input
            type="password"
            autoFocus
            className={`${inputCls} mt-6 text-center`}
            placeholder="Passcode"
            value={pass}
            onChange={(e) => {
              setPass(e.target.value)
              setPassError(false)
            }}
          />
          {passError && (
            <p className="mt-2 text-xs text-chile-light">Wrong passcode.</p>
          )}
          <button type="submit" className="btn-primary mt-4 w-full">
            Enter
          </button>
          <a
            href="/"
            className="mt-4 inline-block text-xs text-cream-dim hover:text-gold"
          >
            ← Back to site
          </a>
        </form>
      </main>
    )
  }

  /* ── Editor ── */
  return (
    <main className="mx-auto w-full max-w-4xl px-5 pb-40 pt-10 sm:px-8">
      <header className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <BrandLogo
            alt="Machita"
            className="h-12 w-12 rounded-full object-cover ring-1 ring-gold/30"
          />
          <div>
            <h1 className="font-display text-2xl font-bold text-gold">
              Machita Admin
            </h1>
            <p className="text-xs text-cream-dim">
              Edit texts, socials & products · Panel de administración
            </p>
          </div>
        </div>
        <a href="/" className="btn-outline !px-4 !py-2 text-xs">
          ← View site
        </a>
      </header>

      {/* Publish workflow explainer */}
      <div className="card mb-8 border-gold/25 bg-gold/5 p-5 text-sm leading-relaxed text-cream-dim">
        <p className="font-semibold text-gold">How publishing works</p>
        <ol className="mt-2 list-inside list-decimal space-y-1">
          <li>
            <strong className="text-cream">Save draft</strong> — previews your
            changes live on the site, on this device only.
          </li>
          <li>
            <strong className="text-cream">Download content.json</strong> —
            exports everything (uploaded images included).
          </li>
          <li>
            Replace <code className="text-gold">public/content.json</code> in
            the project with the downloaded file and redeploy — changes go live
            for everyone.
          </li>
        </ol>
      </div>

      <div className="space-y-6">
        <Section title="Contact & Socials · Contacto y redes">
          <div className="grid gap-3 sm:grid-cols-2">
            <Field
              label="WhatsApp number (digits only, intl. format)"
              value={draft.contact.whatsappNumber}
              onChange={(v) =>
                set('contact', {
                  ...draft.contact,
                  whatsappNumber: v.replace(/\D/g, ''),
                })
              }
            />
            <Field
              label="Phone (display)"
              value={draft.contact.phoneDisplay}
              onChange={(v) => set('contact', { ...draft.contact, phoneDisplay: v })}
            />
            <Field
              label="Order email"
              value={draft.contact.email}
              onChange={(v) => set('contact', { ...draft.contact, email: v })}
            />
            <Field
              label="Instagram handle"
              value={draft.contact.instagramHandle}
              onChange={(v) =>
                set('contact', { ...draft.contact, instagramHandle: v })
              }
            />
            <Field
              label="Instagram URL"
              value={draft.contact.instagramUrl}
              onChange={(v) =>
                set('contact', { ...draft.contact, instagramUrl: v })
              }
            />
          </div>
        </Section>

        <Section title="Hero & Story · Textos principales">
          <BilingualField
            label="Hero description"
            textarea
            value={draft.hero.description}
            onChange={(v) => set('hero', { ...draft.hero, description: v })}
          />
          <BilingualField
            label="Story — paragraph 1"
            textarea
            value={draft.story.p1}
            onChange={(v) => set('story', { ...draft.story, p1: v })}
          />
          <BilingualField
            label="Story — paragraph 2"
            textarea
            value={draft.story.p2}
            onChange={(v) => set('story', { ...draft.story, p2: v })}
          />
        </Section>

        <Section title="Products · Productos">
          <div className="space-y-4">
            {draft.products.map((p, i) => (
              <ProductEditor
                key={p.id}
                product={p}
                onChange={(next) =>
                  set(
                    'products',
                    draft.products.map((x, j) => (j === i ? next : x)),
                  )
                }
              />
            ))}
          </div>
        </Section>

        <Section title="Testimonials · Testimonios">
          <div className="space-y-4">
            {draft.testimonials.map((item, i) => (
              <div
                key={i}
                className="rounded-xl border border-gold/15 bg-charcoal-900/30 p-4"
              >
                <BilingualField
                  label={`Quote ${i + 1}`}
                  value={item.quote}
                  onChange={(v) =>
                    set(
                      'testimonials',
                      draft.testimonials.map((x, j) =>
                        j === i ? { ...x, quote: v } : x,
                      ),
                    )
                  }
                />
                <div className="mt-3">
                  <BilingualField
                    label="Author"
                    value={item.author}
                    onChange={(v) =>
                      set(
                        'testimonials',
                        draft.testimonials.map((x, j) =>
                          j === i ? { ...x, author: v } : x,
                        ),
                      )
                    }
                  />
                </div>
              </div>
            ))}
          </div>
        </Section>
      </div>

      {/* Sticky action bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-gold/15 bg-charcoal-900/95 px-5 py-3 backdrop-blur-md">
        <div className="mx-auto flex w-full max-w-4xl flex-wrap items-center justify-between gap-3">
          <div className="text-xs text-cream-dim">
            {dirty ? (
              <span className="text-gold">● Unsaved changes</span>
            ) : savedAt ? (
              `Draft saved ${savedAt}`
            ) : (
              'No changes'
            )}
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={discardDraft}
              className="btn-outline !px-4 !py-2 text-xs"
            >
              Discard draft
            </button>
            <button
              type="button"
              onClick={saveDraft}
              className="btn-chile !px-5 !py-2 text-xs"
            >
              Save draft (preview)
            </button>
            <button
              type="button"
              onClick={download}
              className="btn-primary !px-5 !py-2 text-xs"
            >
              ⬇ Download content.json
            </button>
          </div>
        </div>
      </div>
    </main>
  )
}
