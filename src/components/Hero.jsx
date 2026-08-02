import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { HERO } from '../data/content'
import { ASSETS } from '../data/assets'
import DepthField from './DepthField'

export default function Hero() {
  const root = useRef(null)
  const video = useRef(null)
  const type = useRef(null)
  const flare = useRef(null)

  // Entrance: type snaps up from a clipped mask. Short, with a touch of overshoot.
  useEffect(() => {
    const ctx = gsap.context(() => {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      if (reduced) {
        gsap.set('.hero-line span, .hero-meta', { yPercent: 0, opacity: 1 })
        return
      }

      const tl = gsap.timeline({ delay: 0.15 })
      tl.from('.hero-line span', {
        yPercent: 115,
        duration: 0.72,
        ease: 'expo.out',
        stagger: 0.07,
      })
        .from('.hero-meta', { y: 18, opacity: 0, duration: 0.5, ease: 'back.out(1.5)', stagger: 0.06 }, '-=0.35')
        .from('.hero-frame', { scale: 1.12, opacity: 0, duration: 1.1, ease: 'expo.out' }, 0)
        .from('.hero-ticker', { opacity: 0, duration: 0.5 }, '-=0.2')
    }, root)
    return () => ctx.revert()
  }, [])

  // Pointer parallax: the footage and the type drift on slightly different
  // multipliers so the frame reads as deeper than the words in front of it.
  useEffect(() => {
    const el = root.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const vx = gsap.quickTo(video.current, 'x', { duration: 0.9, ease: 'power3' })
    const vy = gsap.quickTo(video.current, 'y', { duration: 0.9, ease: 'power3' })
    const tx = gsap.quickTo(type.current, 'x', { duration: 1.1, ease: 'power3' })
    const ty = gsap.quickTo(type.current, 'y', { duration: 1.1, ease: 'power3' })
    const fx = gsap.quickTo(flare.current, 'x', { duration: 1.4, ease: 'power2' })

    const onMove = (e) => {
      const nx = e.clientX / window.innerWidth - 0.5
      const ny = e.clientY / window.innerHeight - 0.5
      vx(nx * -34)
      vy(ny * -22)
      tx(nx * 14)
      ty(ny * 9)
      fx(nx * 90)
    }

    window.addEventListener('pointermove', onMove)
    return () => window.removeEventListener('pointermove', onMove)
  }, [])

  return (
    <section id="top" ref={root} className="relative min-h-[100svh] overflow-hidden bg-ink">
      {/* Showreel snippet, muted and looping behind the type */}
      <div className="hero-frame absolute inset-0">
        <video
          ref={video}
          className="absolute left-1/2 top-1/2 h-[112%] w-[112%] -translate-x-1/2 -translate-y-1/2 object-cover"
          src={ASSETS.clips.luxury}
          poster={ASSETS.stills.luxury}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          aria-hidden="true"
        />
        {/* Grade the footage down so oversized type stays legible over it */}
        <div className="absolute inset-0 bg-ink/62" />
        <div className="absolute inset-0 bg-gradient-to-b from-ink via-ink/25 to-ink" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/85 via-transparent to-ink/55" />
      </div>

      {/* Higgsfield lens-flare plate, screen-blended and pointer-tracked */}
      <img
        ref={flare}
        src={ASSETS.textures.flare}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-0 h-[70%] w-full object-cover opacity-45 mix-blend-screen"
      />

      <DepthField density={700} opacity={0.35} />

      <div className="shell relative z-10 flex min-h-[100svh] flex-col justify-between pb-10 pt-[112px]">
        <div className="hero-meta flex items-center gap-4">
          <span className="h-1.5 w-1.5 bg-acid" />
          <span className="eyebrow">{HERO.eyebrow}</span>
        </div>

        <div ref={type} className="max-w-[1180px] py-10">
          <h1 className="display text-[clamp(3.4rem,12.4vw,11.5rem)]">
            <span className="hero-line block overflow-hidden">
              <span className="block">{HERO.line1}</span>
            </span>
            <span className="hero-line block overflow-hidden">
              <span className="block">{HERO.line2}</span>
            </span>
            <span className="hero-line block overflow-hidden">
              <span className="block text-acid">{HERO.line3}</span>
            </span>
          </h1>

          <div className="mt-10 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <p className="hero-meta max-w-[440px] text-[16px] leading-[1.5] text-bone-dim">{HERO.sub}</p>
            <div className="hero-meta flex flex-wrap gap-3">
              <a href="#booking" className="btn-acid hover:scale-[1.03]" data-cursor="Book">
                {HERO.ctaPrimary}
              </a>
              <a href="#showreel" className="btn-ghost" data-cursor="Play">
                {HERO.ctaSecondary}
              </a>
            </div>
          </div>
        </div>

        {/* Spec ticker — facts only */}
        <div className="hero-ticker relative overflow-hidden border-y border-ink-line py-3">
          <div className="flex w-max animate-none gap-10" style={{ animation: 'ticker 34s linear infinite' }}>
            {[...HERO.ticker, ...HERO.ticker, ...HERO.ticker].map((item, i) => (
              <span key={i} className="flex items-center gap-10 font-mono text-[11px] uppercase tracking-wider2 text-bone-dim">
                {item}
                <span className="h-1 w-1 bg-acid" />
              </span>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes ticker {
          from { transform: translateX(0); }
          to { transform: translateX(-33.333%); }
        }
        @media (prefers-reduced-motion: reduce) {
          .hero-ticker > div { animation: none !important; }
        }
      `}</style>
    </section>
  )
}
