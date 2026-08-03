import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'

/**
 * Custom cursor: a small acid dot with a trailing ring. The ring lags by a few
 * frames and snaps — never floats. Hidden on touch/coarse pointers.
 */
export default function Cursor() {
  const dot = useRef(null)
  const ring = useRef(null)
  const label = useRef(null)
  const [enabled, setEnabled] = useState(false)

  useEffect(() => {
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    if (!fine) return
    setEnabled(true)
    // The native cursor stays visible. Hiding it and drawing our own left
    // laptop users with nothing they could see against a white page — the ring
    // below is decoration that trails the real pointer, never a replacement.

    const xTo = gsap.quickTo(dot.current, 'x', { duration: 0.08, ease: 'power3' })
    const yTo = gsap.quickTo(dot.current, 'y', { duration: 0.08, ease: 'power3' })
    const rxTo = gsap.quickTo(ring.current, 'x', { duration: 0.32, ease: 'power3' })
    const ryTo = gsap.quickTo(ring.current, 'y', { duration: 0.32, ease: 'power3' })

    const onMove = (e) => {
      xTo(e.clientX)
      yTo(e.clientY)
      rxTo(e.clientX)
      ryTo(e.clientY)
    }

    // Anything that wants the big cursor declares it with data-cursor.
    const onOver = (e) => {
      const target = e.target.closest('[data-cursor]')
      const isInteractive = e.target.closest('a, button, input, textarea, select, [role="button"]')

      if (target) {
        const text = target.getAttribute('data-cursor')
        label.current.textContent = text
        gsap.to(ring.current, { scale: 3.1, borderColor: '#C8A02C', duration: 0.28, ease: 'back.out(2)' })
        gsap.to(label.current, { opacity: 1, duration: 0.18 })
        gsap.to(dot.current, { scale: 0, duration: 0.2 })
      } else if (isInteractive) {
        gsap.to(ring.current, { scale: 1.9, borderColor: '#C8A02C', duration: 0.24, ease: 'back.out(2)' })
        gsap.to(label.current, { opacity: 0, duration: 0.12 })
        gsap.to(dot.current, { scale: 0.4, duration: 0.2 })
      } else {
        gsap.to(ring.current, { scale: 1, borderColor: '#CFC8B8', duration: 0.24, ease: 'power3.out' })
        gsap.to(label.current, { opacity: 0, duration: 0.12 })
        gsap.to(dot.current, { scale: 1, duration: 0.2 })
      }
    }

    const onDown = () => gsap.to(ring.current, { scale: 0.8, duration: 0.12 })
    const onUp = () => gsap.to(ring.current, { scale: 1, duration: 0.18, ease: 'back.out(2)' })
    const onLeave = () => gsap.to([dot.current, ring.current], { opacity: 0, duration: 0.15 })
    const onEnter = () => gsap.to([dot.current, ring.current], { opacity: 1, duration: 0.15 })

    window.addEventListener('mousemove', onMove)
    window.addEventListener('mouseover', onOver)
    window.addEventListener('mousedown', onDown)
    window.addEventListener('mouseup', onUp)
    document.addEventListener('mouseleave', onLeave)
    document.addEventListener('mouseenter', onEnter)

    return () => {
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mouseover', onOver)
      window.removeEventListener('mousedown', onDown)
      window.removeEventListener('mouseup', onUp)
      document.removeEventListener('mouseleave', onLeave)
      document.removeEventListener('mouseenter', onEnter)
    }
  }, [])

  if (!enabled) return null

  return (
    <>
      {/* Sits under the real cursor, so it reads as a highlight rather than a
          replacement. z-index stays below the nav and any overlay. */}
      <div
        ref={dot}
        className="pointer-events-none fixed left-0 top-0 z-[40] h-[5px] w-[5px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold"
        style={{ transform: 'translate(-50%, -50%)' }}
      />
      <div
        ref={ring}
        className="pointer-events-none fixed left-0 top-0 z-[40] flex h-10 w-10 items-center justify-center rounded-full border-2 border-gold/70"
        style={{ transform: 'translate(-50%, -50%)', marginLeft: -20, marginTop: -20 }}
      >
        <span
          ref={label}
          className="whitespace-nowrap font-mono text-[3.4px] font-semibold uppercase tracking-[0.18em] text-gold-deep opacity-0"
        />
      </div>
    </>
  )
}
