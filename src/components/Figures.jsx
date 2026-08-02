import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { FIGURES } from '../data/content'
import { ASSETS } from '../data/assets'

gsap.registerPlugin(ScrollTrigger)

function Figure({ item }) {
  const numberRef = useRef(null)

  useEffect(() => {
    const el = numberRef.current
    if (!el) return

    const decimals = item.decimals ?? 0
    const format = (v) =>
      decimals > 0
        ? v.toFixed(decimals)
        : Math.round(v).toLocaleString('en-GB')

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      el.textContent = format(item.value)
      return
    }

    const counter = { v: 0 }
    el.textContent = format(0)

    const tween = gsap.to(counter, {
      v: item.value,
      duration: 1.15,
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
    <div className="reveal group relative border-t border-ink-line pt-7">
      <div className="display flex items-baseline text-[clamp(3rem,7.4vw,6.6rem)]">
        {item.prefix && <span className="text-acid">{item.prefix}</span>}
        <span ref={numberRef}>0</span>
        {/* Tight symbols hug the number; word units get their own scale. */}
        {item.suffix && <span className="text-acid">{item.suffix}</span>}
        {item.unit && <span className="ml-3 text-[0.3em] text-acid">{item.unit}</span>}
      </div>
      <div className="mt-5 font-mono text-[11px] uppercase tracking-wider2 text-bone">{item.label}</div>
      <p className="mt-2 max-w-[300px] text-[14px] leading-[1.5] text-bone-dim">{item.note}</p>
    </div>
  )
}

export default function Figures() {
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
    <section id="figures" ref={root} className="relative overflow-hidden border-t border-ink-line bg-ink py-24 md:py-32">
      {/* Rooftop motion-trail plate as a divider texture */}
      <img
        src={ASSETS.textures.trail}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[190px] w-full object-cover opacity-30 mix-blend-screen"
      />

      <div className="shell relative">
        <div className="reveal mb-16 flex items-center gap-4">
          <span className="h-1.5 w-1.5 bg-acid" />
          <span className="eyebrow">By the numbers — trailing 12 months</span>
        </div>

        <div className="grid grid-cols-1 gap-x-10 gap-y-14 md:grid-cols-3">
          {FIGURES.map((item) => (
            <Figure key={item.label} item={item} />
          ))}
        </div>
      </div>
    </section>
  )
}
