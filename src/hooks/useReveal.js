import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/**
 * Scroll-reveal helper. Returns a ref to attach to a container; every child
 * marked with the `.reveal` class fades + rises into view, staggered, when the
 * container scrolls into the viewport. Respects prefers-reduced-motion.
 */
export function useReveal({ stagger = 0.12, y = 32, start = 'top 82%' } = {}) {
  const scope = useRef(null)

  useEffect(() => {
    const el = scope.current
    if (!el) return

    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches

    const targets = el.querySelectorAll('.reveal')
    if (!targets.length) return

    if (prefersReduced) {
      gsap.set(targets, { opacity: 1, y: 0 })
      return
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        targets,
        { opacity: 0, y },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power3.out',
          stagger,
          scrollTrigger: {
            trigger: el,
            start,
          },
        },
      )
    }, el)

    return () => ctx.revert()
  }, [stagger, y, start])

  return scope
}
