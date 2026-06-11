import { useEffect, useMemo, useRef, useState } from 'react'
import { ADMIN_PASSCODE } from '../config.js'
import {
  useContent,
  mergeContent,
  DRAFT_KEY,
} from '../context/ContentContext.jsx'
import { defaultContent } from '../data/defaultContent.js'
import BrandLogo from '../components/BrandLogo.jsx'
import RichTextEditor from './RichTextEditor.jsx'
import LivePreview from './LivePreview.jsx'

// ─────────────────────────────────────────────────────────────────────────────
//  Machita Admin — visual editor with live preview.
//
//  Publishing (static site, no backend):
//    1. Edit on the left → see it live on the right.
//    2. "Save draft" stores changes on THIS device and previews them on the
//       real site too.
//    3. "Download content.json" exports everything (uploaded images embedded).
//    4. Replace public/content.json in the project and redeploy → live for all.
// ─────────────────────────────────────────────────────────────────────────────

const MAX_IMAGE_PX = 800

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

const uid = () => 'p-' + Math.random().toString(36).slice(2, 9)

/* ── Form primitives (module-level so inputs keep focus across renders) ──── */

const inputCls =
  'w-full rounded-xl border border-gold/20 bg-charcoal-900/60 px-3 py-2 text-sm text-cream placeholder:text-cream-dim/50 outline-none transition focus:border-gold'

function Lbl({ children }) {
  return (
    <span className="mb-1 block text-xs font-semibold uppercase tracking-wider text-cream-dim">
      {children}
    </span>
  )
}

function Field({ label, value, onChange, textarea, type = 'text' }) {
  const Tag = textarea ? 'textarea' : 'input'
  return (
    <label className="block">
      {label && <Lbl>{label}</Lbl>}
      <Tag
        type={textarea ? undefined : type}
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

function BilingualRich({ label, value, onChange, placeholder }) {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      <div>
        <Lbl>{label} (EN)</Lbl>
        <RichTextEditor
          value={value.en}
          placeholder={placeholder}
          onChange={(v) => onChange({ ...value, en: v })}
        />
      </div>
      <div>
        <Lbl>{label} (ES)</Lbl>
        <RichTextEditor
          value={value.es}
          placeholder={placeholder}
          onChange={(v) => onChange({ ...value, es: v })}
        />
      </div>
    </div>
  )
}

function Card({ children, disabled }) {
  return (
    <div
      className={`rounded-xl border border-gold/15 bg-charcoal-900/30 p-4 transition ${
        disabled ? 'opacity-50' : ''
      }`}
    >
      {children}
    </div>
  )
}

// Row of reorder / disable / remove controls used by products & testimonials.
function ItemControls({ index, count, enabled, onMove, onToggle, onRemove }) {
  return (
    <div className="flex items-center gap-1">
      <button
        type="button"
        title="Move up"
        disabled={index === 0}
        onClick={() => onMove(index, -1)}
        className="flex h-7 w-7 items-center justify-center rounded text-cream-dim transition hover:bg-gold/10 hover:text-gold disabled:opacity-30"
      >
        ↑
      </button>
      <button
        type="button"
        title="Move down"
        disabled={index === count - 1}
        onClick={() => onMove(index, 1)}
        className="flex h-7 w-7 items-center justify-center rounded text-cream-dim transition hover:bg-gold/10 hover:text-gold disabled:opacity-30"
      >
        ↓
      </button>
      <button
        type="button"
        onClick={() => onToggle(index)}
        className={`rounded px-2 py-1 text-xs font-semibold transition ${
          enabled
            ? 'text-cream-dim hover:bg-gold/10 hover:text-gold'
            : 'bg-gold/15 text-gold'
        }`}
      >
        {enabled ? 'Disable' : 'Enable'}
      </button>
      <button
        type="button"
        onClick={() => onRemove(index)}
        className="rounded px-2 py-1 text-xs font-semibold text-cream-dim transition hover:bg-chile/20 hover:text-chile-light"
      >
        Remove
      </button>
    </div>
  )
}

/* ── Product editor ────────────────────────────────────────────────────── */

function ProductEditor({ product, index, count, onChange, onMove, onToggle, onRemove }) {
  const fileRef = useRef(null)
  const [imgError, setImgError] = useState('')
  const enabled = product.enabled !== false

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
    <Card disabled={!enabled}>
      <div className="mb-3 flex items-center justify-between gap-2">
        <span className="text-xs text-cream-dim/60">
          id: <code className="text-gold/70">{product.id}</code>
          {!enabled && <span className="ml-2 text-gold">· hidden</span>}
        </span>
        <ItemControls
          index={index}
          count={count}
          enabled={enabled}
          onMove={onMove}
          onToggle={onToggle}
          onRemove={onRemove}
        />
      </div>

      <div className="flex flex-col gap-4 sm:flex-row">
        <div className="flex w-full shrink-0 flex-col items-center gap-2 sm:w-32">
          <div className="flex h-28 w-28 items-center justify-center overflow-hidden rounded-xl border border-gold/20 bg-charcoal-900/60">
            {product.image ? (
              <img
                src={product.image}
                alt={product.name}
                className="h-full w-full object-cover"
              />
            ) : (
              <span className="px-2 text-center text-xs text-cream-dim/60">
                Jar mockup
              </span>
            )}
          </div>
          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            className="btn-outline !px-3 !py-1.5 text-xs"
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
            <Field
              label="Price (USD)"
              type="number"
              value={product.price}
              onChange={(v) =>
                onChange({ ...product, price: Number(v) || 0 })
              }
            />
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
    </Card>
  )
}

/* ── Dashboard ─────────────────────────────────────────────────────────── */

const TABS = [
  { id: 'brand', label: 'Brand & Story' },
  { id: 'products', label: 'Products' },
  { id: 'testimonials', label: 'Testimonials' },
  { id: 'contact', label: 'Contact' },
]

export default function AdminDashboard() {
  const { content, setContent } = useContent()
  const [authed, setAuthed] = useState(
    () => sessionStorage.getItem('machita-admin') === '1',
  )
  const [pass, setPass] = useState('')
  const [passError, setPassError] = useState(false)
  const [draft, setDraft] = useState(() => structuredClone(content))
  const [savedAt, setSavedAt] = useState(null)
  const [tab, setTab] = useState('brand')
  const [previewLang, setPreviewLang] = useState('en')
  const [previewTheme, setPreviewTheme] = useState('light')
  const [mobileView, setMobileView] = useState('edit') // edit | preview

  // Debounce the content fed to the live preview so typing stays smooth.
  const [previewContent, setPreviewContent] = useState(() =>
    mergeContent(defaultContent, draft),
  )
  useEffect(() => {
    const id = setTimeout(
      () => setPreviewContent(mergeContent(defaultContent, draft)),
      200,
    )
    return () => clearTimeout(id)
  }, [draft])

  useEffect(() => {
    document.title = 'Machita · Admin'
    const meta = document.createElement('meta')
    meta.name = 'robots'
    meta.content = 'noindex, nofollow'
    document.head.appendChild(meta)
    return () => meta.remove()
  }, [])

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

  // Generic list helpers for products & testimonials.
  const updateAt = (key, i, next) =>
    set(
      key,
      draft[key].map((x, j) => (j === i ? next : x)),
    )
  const removeAt = (key, i) =>
    set(
      key,
      draft[key].filter((_, j) => j !== i),
    )
  const toggleAt = (key, i) =>
    updateAt(key, i, { ...draft[key][i], enabled: draft[key][i].enabled === false })
  const moveAt = (key, i, dir) => {
    const j = i + dir
    if (j < 0 || j >= draft[key].length) return
    const arr = [...draft[key]]
    ;[arr[i], arr[j]] = [arr[j], arr[i]]
    set(key, arr)
  }

  const addProduct = () =>
    set('products', [
      ...draft.products,
      {
        id: uid(),
        enabled: true,
        name: 'New product',
        size: '8 oz',
        price: 10,
        image: '',
        accent: 'gold',
        badge: { en: '', es: '' },
        description: { en: '', es: '' },
      },
    ])

  const addTestimonial = () =>
    set('testimonials', [
      ...draft.testimonials,
      { enabled: true, quote: { en: '', es: '' }, author: { en: '', es: '' } },
    ])

  const saveDraft = () => {
    const next = mergeContent(defaultContent, draft)
    localStorage.setItem(DRAFT_KEY, JSON.stringify(next))
    setContent(next)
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

  /* ── Editor panes ── */
  const editor = (
    <div className="space-y-6">
      {/* Tabs */}
      <div className="flex flex-wrap gap-2">
        {TABS.map((tb) => (
          <button
            key={tb.id}
            type="button"
            onClick={() => setTab(tb.id)}
            className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
              tab === tb.id
                ? 'bg-gold text-charcoal-900'
                : 'border border-gold/25 text-cream-dim hover:border-gold/60 hover:text-gold'
            }`}
          >
            {tb.label}
          </button>
        ))}
      </div>

      {tab === 'brand' && (
        <div className="space-y-6">
          <section className="space-y-4">
            <h2 className="font-display text-lg font-bold text-gold">Hero</h2>
            <BilingualRich
              label="Hero description"
              placeholder="Short intro under the logo…"
              value={draft.hero.description}
              onChange={(v) => set('hero', { ...draft.hero, description: v })}
            />
          </section>
          <section className="space-y-4">
            <h2 className="font-display text-lg font-bold text-gold">Story</h2>
            <BilingualRich
              label="Paragraph 1"
              value={draft.story.p1}
              onChange={(v) => set('story', { ...draft.story, p1: v })}
            />
            <BilingualRich
              label="Paragraph 2"
              value={draft.story.p2}
              onChange={(v) => set('story', { ...draft.story, p2: v })}
            />
          </section>
        </div>
      )}

      {tab === 'products' && (
        <div className="space-y-4">
          {draft.products.map((p, i) => (
            <ProductEditor
              key={p.id}
              product={p}
              index={i}
              count={draft.products.length}
              onChange={(next) => updateAt('products', i, next)}
              onMove={(idx, dir) => moveAt('products', idx, dir)}
              onToggle={(idx) => toggleAt('products', idx)}
              onRemove={(idx) => removeAt('products', idx)}
            />
          ))}
          <button type="button" onClick={addProduct} className="btn-outline w-full">
            + Add product
          </button>
          <p className="text-xs leading-relaxed text-cream-dim/70">
            Tip: the 4-jar auto-upgrade relies on the product ids
            <code className="text-gold/70"> single-8oz </code> and
            <code className="text-gold/70"> pack-4</code>. Keep those two if you
            want that feature.
          </p>
        </div>
      )}

      {tab === 'testimonials' && (
        <div className="space-y-4">
          {draft.testimonials.map((item, i) => {
            const enabled = item.enabled !== false
            return (
              <Card key={i} disabled={!enabled}>
                <div className="mb-3 flex items-center justify-between">
                  <span className="text-xs text-cream-dim/60">
                    Testimonial {i + 1}
                    {!enabled && <span className="ml-2 text-gold">· hidden</span>}
                  </span>
                  <ItemControls
                    index={i}
                    count={draft.testimonials.length}
                    enabled={enabled}
                    onMove={(idx, dir) => moveAt('testimonials', idx, dir)}
                    onToggle={(idx) => toggleAt('testimonials', idx)}
                    onRemove={(idx) => removeAt('testimonials', idx)}
                  />
                </div>
                <BilingualField
                  label="Quote"
                  value={item.quote}
                  onChange={(v) =>
                    updateAt('testimonials', i, { ...item, quote: v })
                  }
                />
                <div className="mt-3">
                  <BilingualField
                    label="Author"
                    value={item.author}
                    onChange={(v) =>
                      updateAt('testimonials', i, { ...item, author: v })
                    }
                  />
                </div>
              </Card>
            )
          })}
          <button
            type="button"
            onClick={addTestimonial}
            className="btn-outline w-full"
          >
            + Add testimonial
          </button>
        </div>
      )}

      {tab === 'contact' && (
        <div className="grid gap-3 sm:grid-cols-2">
          <Field
            label="WhatsApp number (digits only)"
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
            label="Owner name"
            value={draft.contact.owner || ''}
            onChange={(v) => set('contact', { ...draft.contact, owner: v })}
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
      )}
    </div>
  )

  const preview = (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-between gap-2 border-b border-gold/10 bg-charcoal-900/60 px-3 py-2">
        <span className="text-xs font-semibold uppercase tracking-wider text-cream-dim">
          Live preview
        </span>
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => setPreviewLang((l) => (l === 'en' ? 'es' : 'en'))}
            className="rounded-full border border-gold/30 px-2.5 py-1 text-xs font-bold text-gold transition hover:bg-gold/10"
          >
            {previewLang === 'en' ? 'EN' : 'ES'}
          </button>
          <button
            type="button"
            onClick={() =>
              setPreviewTheme((t) => (t === 'dark' ? 'light' : 'dark'))
            }
            className="rounded-full border border-gold/30 px-2.5 py-1 text-xs font-semibold text-gold transition hover:bg-gold/10"
          >
            {previewTheme === 'dark' ? '☾ Dark' : '☀ Light'}
          </button>
        </div>
      </div>
      <div className="flex-1 overflow-y-auto bg-charcoal-900">
        {/* pointer-events-none: preview is look-only, clicks don't fire */}
        <div className="pointer-events-none origin-top">
          <LivePreview
            content={previewContent}
            lang={previewLang}
            theme={previewTheme}
          />
        </div>
      </div>
    </div>
  )

  /* ── Layout ── */
  return (
    <div className="flex h-screen flex-col bg-charcoal-800">
      <header className="flex flex-wrap items-center justify-between gap-3 border-b border-gold/15 px-4 py-3 sm:px-6">
        <div className="flex items-center gap-3">
          <BrandLogo
            alt="Machita"
            className="h-10 w-10 rounded-full object-cover ring-1 ring-gold/30"
          />
          <div>
            <h1 className="font-display text-xl font-bold text-gold">
              Machita Admin
            </h1>
            <p className="text-xs text-cream-dim">Edit & preview your site</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {/* Mobile edit/preview toggle */}
          <div className="flex rounded-full border border-gold/25 p-0.5 lg:hidden">
            {['edit', 'preview'].map((v) => (
              <button
                key={v}
                type="button"
                onClick={() => setMobileView(v)}
                className={`rounded-full px-3 py-1 text-xs font-semibold capitalize transition ${
                  mobileView === v ? 'bg-gold text-charcoal-900' : 'text-cream-dim'
                }`}
              >
                {v}
              </button>
            ))}
          </div>
          <a href="/" className="btn-outline !px-3 !py-2 text-xs">
            View site
          </a>
        </div>
      </header>

      {/* Publish explainer */}
      <div className="border-b border-gold/10 bg-gold/5 px-4 py-2 text-xs text-cream-dim sm:px-6">
        Edit on the left, preview on the right. <strong className="text-gold">Save draft</strong>{' '}
        to preview on the real site · <strong className="text-gold">Download content.json</strong>{' '}
        and replace it in the project to publish for everyone.
      </div>

      <div className="flex min-h-0 flex-1">
        {/* Editor */}
        <div
          className={`min-h-0 flex-1 overflow-y-auto px-4 py-5 sm:px-6 lg:max-w-[46%] lg:border-r lg:border-gold/15 ${
            mobileView === 'preview' ? 'hidden lg:block' : ''
          }`}
        >
          {editor}
        </div>

        {/* Preview */}
        <div
          className={`min-h-0 flex-1 ${
            mobileView === 'edit' ? 'hidden lg:flex' : 'flex'
          }`}
        >
          {preview}
        </div>
      </div>

      {/* Action bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-gold/15 bg-charcoal-900/95 px-4 py-3 sm:px-6">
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
            Save draft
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
  )
}
