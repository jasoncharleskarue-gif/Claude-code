import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { PRICE_BAND } from '../data/content'
import { ASSETS } from '../data/assets'

gsap.registerPlugin(ScrollTrigger)

/**
 * The band that used to hold invented performance stats. Every number here is
 * a client-supplied price or arithmetic on one — see the note in content.js.
 */
function Figure({ item }) {
  const numberRef = useRef(null)

  useEffect(() => {
    const el = numberRef.current
    if (!el) return
    const format = (v) => Math.round(v).toLocaleString('en-GB')

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      el.textContent = format(item.value)
      return
    }

    const counter = { v: 0 }
    el.textContent = format(0)

    const tween = gsap.to(counter, {
      v: item.value,
      duration: 1.05,
      ease: 'power3.out',
      scrollTrigger: { trigger: el, start: 'top 88%', once: true },
      onUpdate: () => {
        el.textContent = format(counter.v)
      },
    })

    return () => {
      tween.scrollTrigger?.kill()
      tween.kill()
    }
  }, [item])

  return (
    <a href={item.href} className="reveal group block border-t border-paper-line pt-7" data-cursor="See">
      <div className="display flex items-baseline text-[clamp(2.8rem,6.6vw,5.6rem)] text-ink transition-colors duration-200 group-hover:text-gold-deep">
        {item.prefix && <span>{item.prefix}</span>}
        <span ref={numberRef}>0</span>
      </div>
      <div className="mt-5 font-mono text-[11px] uppercase tracking-wider2 text-ink">{item.label}</div>
      <p className="mt-2 max-w-[310px] text-[14px] leading-[1.55] text-ink-dim">{item.note}</p>
    </a>
  )
}

export default function PriceBand() {
  const root = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
      gsap.to('.reveal', {
        opacity: 1,
        y: 0,
        duration: 0.5,
        ease: 'back.out(1.4)',
        stagger: 0.08,
        scrollTrigger: { trigger: root.current, start: 'top 82%', once: true },
      })
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <section
      id="figures"
      ref={root}
      className="relative overflow-hidden border-b border-paper-line bg-paper py-24 md:py-28"
    >
      {/* Architectural line plate, very faint — a texture, not an image */}
      <img
        src={ASSETS.textures.lines}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-[0.05] invert"
      />

      <div className="shell relative">
        <div className="reveal mb-14 flex items-center gap-4">
          <span className="h-1.5 w-1.5 bg-gold" />
          <span className="eyebrow">{PRICE_BAND.eyebrow}</span>
        </div>

        <div className="grid grid-cols-1 gap-x-10 gap-y-12 md:grid-cols-3">
          {PRICE_BAND.items.map((item) => (
            <Figure key={item.label} item={item} />
          ))}
        </div>
      </div>
    </section>
  )
}
