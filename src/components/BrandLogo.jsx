import { useState } from 'react'
import { useTheme } from '../context/ThemeContext.jsx'

// Theme-aware brand logo:
//   dark mode  → /logo.jpg        (black label)
//   light mode → /logo-light.jpg  (cream label)
// Falls back to the dark logo if the light file is missing; calls
// onUnavailable (and renders nothing) if no logo file exists at all.
export default function BrandLogo({ className = '', alt = 'Machita', onUnavailable }) {
  const { theme } = useTheme()
  const [lightMissing, setLightMissing] = useState(false)
  const [darkMissing, setDarkMissing] = useState(false)

  if (darkMissing) return null

  const useLight = theme === 'light' && !lightMissing
  const src = useLight ? '/logo-light.jpg' : '/logo.jpg'

  const handleError = () => {
    if (useLight) {
      setLightMissing(true)
    } else {
      setDarkMissing(true)
      onUnavailable?.()
    }
  }

  return (
    <img
      src={src}
      alt={alt}
      decoding="async"
      onError={handleError}
      className={className}
    />
  )
}
