import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/**
 * Scroll-triggered reveal for any descendant marked `.reveal` / `.reveal-line`.
 * Short durations with a slight overshoot — things snap into place, they don't drift.
 */
export function useReveal(options = {}) {
  const { start = 'top 82%', stagger = 0.06, y = 28 } = options
  const scope = useRef(null)

  useEffect(() => {
    const root = scope.current
    if (!root) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const ctx = gsap.context(() => {
      const items = gsap.utils.toArray('.reveal', root)
      if (items.length) {
        // Initial offset comes from the .reveal class so nothing flashes
        // before GSAP takes over; restate it here so `y` stays configurable.
        gsap.set(items, { y, opacity: 0 })
        gsap.to(items, {
          opacity: 1,
          y: 0,
          duration: 0.55,
          ease: 'back.out(1.4)',
          stagger,
          scrollTrigger: { trigger: root, start, once: true },
        })
      }

      const lines = gsap.utils.toArray('.reveal-line', root)
      if (lines.length) {
        gsap.to(lines, {
          scaleX: 1,
          duration: 0.7,
          ease: 'power3.out',
          stagger: 0.05,
          scrollTrigger: { trigger: root, start, once: true },
        })
      }
    }, root)

    return () => ctx.revert()
  }, [start, stagger, y])

  return scope
}
