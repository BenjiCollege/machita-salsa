import { useEffect, useRef, useState } from 'react'

// Loads the reCAPTCHA v2 script once and renders a checkbox widget into
// `containerRef` when `active` (the checkout is open) and a site key is set.
// Returns the current token ('' until the user passes the checkbox).

let scriptPromise
function loadScript() {
  if (scriptPromise) return scriptPromise
  scriptPromise = new Promise((resolve, reject) => {
    if (window.grecaptcha?.render) return resolve()
    const s = document.createElement('script')
    s.src = 'https://www.google.com/recaptcha/api.js?render=explicit'
    s.async = true
    s.defer = true
    s.onload = () => {
      const ready = () =>
        window.grecaptcha?.render ? resolve() : setTimeout(ready, 50)
      ready()
    }
    s.onerror = reject
    document.head.appendChild(s)
  })
  return scriptPromise
}

export function useRecaptcha(siteKey, active) {
  const containerRef = useRef(null)
  const widgetId = useRef(null)
  const [token, setToken] = useState('')
  const enabled = Boolean(siteKey)

  useEffect(() => {
    if (!enabled || !active || !containerRef.current) return
    let cancelled = false
    loadScript()
      .then(() => {
        if (cancelled || widgetId.current !== null) return
        widgetId.current = window.grecaptcha.render(containerRef.current, {
          sitekey: siteKey,
          callback: (t) => setToken(t),
          'expired-callback': () => setToken(''),
          'error-callback': () => setToken(''),
        })
      })
      .catch(() => {
        /* network/script error — leave token empty so the gate fails closed */
      })
    return () => {
      cancelled = true
    }
  }, [enabled, active, siteKey])

  const reset = () => {
    if (window.grecaptcha && widgetId.current !== null) {
      window.grecaptcha.reset(widgetId.current)
    }
    setToken('')
  }

  return { containerRef, token, reset, enabled }
}
