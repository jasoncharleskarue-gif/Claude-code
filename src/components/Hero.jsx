import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { HERO } from '../data/content'
import { ASSETS } from '../data/assets'
import DepthField from './DepthField'

export default function Hero() {
  const root = useRef(null)
  const video = useRef(null)
  const type = useRef(null)

  // Entrance: type snaps up from a clipped mask. Short, with a touch of overshoot.
  useEffect(() => {
    const ctx = gsap.context(() => {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      if (reduced) {
        gsap.set('.hero-line span, .hero-meta, .hero-frame', { yPercent: 0, opacity: 1, scale: 1 })
        return
      }

      const tl = gsap.timeline({ delay: 0.12 })
      tl.from('.hero-line span', { yPercent: 115, duration: 0.7, ease: 'expo.out', stagger: 0.07 })
        .from('.hero-meta', { y: 18, opacity: 0, duration: 0.5, ease: 'back.out(1.5)', stagger: 0.06 }, '-=0.34')
        .from('.hero-frame', { scale: 1.06, opacity: 0, duration: 0.9, ease: 'expo.out' }, 0.1)
        .from('.hero-ticker', { opacity: 0, duration: 0.5 }, '-=0.2')
    }, root)
    return () => ctx.revert()
  }, [])

  // Pointer parallax — the video and the type drift on different multipliers.
  useEffect(() => {
    if (!root.current) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const vx = gsap.quickTo(video.current, 'x', { duration: 0.9, ease: 'power3' })
    const vy = gsap.quickTo(video.current, 'y', { duration: 0.9, ease: 'power3' })
    const tx = gsap.quickTo(type.current, 'x', { duration: 1.1, ease: 'power3' })
    const ty = gsap.quickTo(type.current, 'y', { duration: 1.1, ease: 'power3' })

    const onMove = (e) => {
      const nx = e.clientX / window.innerWidth - 0.5
      const ny = e.clientY / window.innerHeight - 0.5
      vx(nx * -26)
      vy(ny * -18)
      tx(nx * 10)
      ty(ny * 7)
    }

    window.addEventListener('pointermove', onMove)
    return () => window.removeEventListener('pointermove', onMove)
  }, [])

  return (
    <section id="top" className="relative overflow-hidden bg-paper" ref={root}>
      {/* Ambient depth — dark motes on white, kept well under the type. */}
      <DepthField density={520} opacity={0.16} />

      <div className="shell relative pb-12 pt-[104px] md:pt-[128px]">
        <div className="hero-meta mb-10 flex items-center gap-4">
          <span className="h-1.5 w-1.5 bg-gold" />
          <span className="eyebrow">{HERO.eyebrow}</span>
        </div>

        <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12 lg:gap-8">
          <div ref={type} className="lg:col-span-7">
            {/* Sized so the longest line ("walkthrough.") clears the column —
                .hero-line clips horizontally as well as vertically. */}
            <h1 className="display text-[clamp(2.6rem,6.5vw,5.5rem)]">
              <span className="hero-line block overflow-hidden">
                <span className="block">{HERO.line1}</span>
              </span>
              <span className="hero-line block overflow-hidden">
                <span className="block">{HERO.line2}</span>
              </span>
              <span className="hero-line block overflow-hidden">
                <span className="block text-gold-deep">{HERO.line3}</span>
              </span>
            </h1>

            <p className="hero-meta mt-8 max-w-[470px] text-[16px] leading-[1.55] text-ink-dim">
              {HERO.sub}
            </p>

            <div className="hero-meta mt-9 flex flex-wrap items-center gap-3">
              <a href="#pricing" className="btn-gold hover:scale-[1.03]" data-cursor="Price it">
                {HERO.ctaPrimary}
              </a>
              <a href="#portfolio" className="btn-ghost" data-cursor="Watch">
                {HERO.ctaSecondary}
              </a>
            </div>

            <p className="hero-meta mt-5 font-mono text-[10px] uppercase tracking-wider2 text-ink-dim">
              Price is set by floor area — nothing else
            </p>
          </div>

          {/* The product itself: an animation made from stills. */}
          <div className="hero-frame lg:col-span-5">
            <div className="relative aspect-[4/3] w-full overflow-hidden border border-paper-line bg-paper-soft">
              <video
                ref={video}
                className="absolute left-1/2 top-1/2 h-[108%] w-[108%] -translate-x-1/2 -translate-y-1/2 object-cover"
                src={ASSETS.clips.luxury}
                poster={ASSETS.stills.luxury}
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
                aria-hidden="true"
              />
              <span className="absolute left-4 top-4 bg-paper/90 px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider2 text-ink backdrop-blur-sm">
                Example animation
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Spec ticker — only what the business actually does */}
      <div className="hero-ticker relative overflow-hidden border-y border-paper-line bg-paper-soft py-3">
        <div className="flex w-max gap-10" style={{ animation: 'ticker 34s linear infinite' }}>
          {[...HERO.ticker, ...HERO.ticker, ...HERO.ticker].map((item, i) => (
            <span
              key={i}
              className="flex items-center gap-10 font-mono text-[11px] uppercase tracking-wider2 text-ink-dim"
            >
              {item}
              <span className="h-1 w-1 bg-gold" />
            </span>
          ))}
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
