import { useEffect } from 'react'
import BrandLogo from './BrandLogo.jsx'
import { useLang } from '../context/LanguageContext.jsx'

export default function NotFound() {
  const { t } = useLang()

  useEffect(() => {
    document.title = `404 — Machita`
  }, [])

  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-5 py-20 text-center">
      <BrandLogo
        alt="Machita"
        className="h-36 w-36 rounded-full object-cover opacity-90 drop-shadow-xl"
      />
      <p className="mt-8 font-display text-7xl font-extrabold text-gold">404</p>
      <h1 className="mt-2 font-display text-2xl font-bold text-cream">
        {t.notFound.title}
      </h1>
      <p className="mt-2 max-w-sm text-cream-dim">{t.notFound.body}</p>
      <a href="/" className="btn-primary mt-8">
        🌶️ {t.notFound.back}
      </a>
    </main>
  )
}
