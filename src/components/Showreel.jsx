import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ASSETS, REEL_TIMESTAMPS, REEL_DURATION } from '../data/assets'
import { REEL_CUTS } from '../data/content'

gsap.registerPlugin(ScrollTrigger)

/**
 * The showpiece. A pinned section where scroll controls the FRAME around the
 * footage — never the footage itself.
 *
 * Two independent clocks, deliberately:
 *   1. Scroll  → drives the frame: a fast snap from a small framed element to
 *                full-bleed, the split headline pushing apart, the accent line.
 *   2. Video   → drives the data cards, off its own `timeupdate` against the
 *                known cut timestamps in REEL_TIMESTAMPS.
 *
 * We only ever READ video.currentTime. Assigning to it (scrubbing playback from
 * scroll) is what makes reels stutter and desync, so it never happens here.
 */
export default function Showreel() {
  const section = useRef(null)
  const frame = useRef(null)
  const video = useRef(null)
  const headTop = useRef(null)
  const headBottom = useRef(null)
  const accentLine = useRef(null)
  const bgPlate = useRef(null)

  const scrollBar = useRef(null)
  const scrollHint = useRef(null)

  const [active, setActive] = useState(0)
  const [cutProgress, setCutProgress] = useState(0)
  const activeRef = useRef(0)

  // --- Frame choreography (scroll) ---------------------------------------
  useEffect(() => {
    const el = section.current
    if (!el) return

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) {
      gsap.set(frame.current, { scale: 1, borderRadius: 0 })
      gsap.set([headTop.current, headBottom.current], { yPercent: 0 })
      gsap.set(accentLine.current, { scaleX: 1, top: '72px' })
      gsap.set('.reel-chrome', { opacity: 1 })
      return
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: el,
          start: 'top top',
          end: 'bottom bottom',
          pin: '.reel-stage',
          pinSpacing: false,
          scrub: 0.6,
          anticipatePin: 1,
          // While the stage is pinned the page looks frozen, so the section has
          // to prove it is still moving: a progress bar that tracks the pin, and
          // a hint that fades out once the user is clearly scrolling.
          onUpdate: (self) => {
            if (scrollBar.current) {
              scrollBar.current.style.transform = `scaleX(${self.progress})`
            }
            if (scrollHint.current) {
              scrollHint.current.style.opacity = self.progress > 0.55 ? '0' : '1'
            }
          },
        },
      })

      // Beat 1 — hold small. The user sees a framed element, not a background.
      tl.to({}, { duration: 0.06 })

      // Beat 2 — the snap. Short window, expo ease: it arrives, it doesn't grow.
      tl.to(frame.current, { scale: 1, borderRadius: 0, duration: 0.14, ease: 'expo.inOut' }, 0.06)
        .to(headTop.current, { yPercent: -100, duration: 0.14, ease: 'expo.inOut' }, 0.06)
        .to(headBottom.current, { yPercent: 100, duration: 0.14, ease: 'expo.inOut' }, 0.06)
        // The accent line races out to full width and rides up to the frame's
        // new top edge, so it marks the expansion instead of bisecting the shot.
        .to(accentLine.current, { scaleX: 1, top: '72px', duration: 0.14, ease: 'expo.inOut' }, 0.06)
        .to('.reel-chrome', { opacity: 1, duration: 0.06 }, 0.16)

      // Beat 3 — hold full-bleed. The remaining scroll distance is what gives
      // the reel room to run at natural speed before the pin releases.
      tl.to({}, { duration: 0.8 })

      gsap.to(bgPlate.current, {
        yPercent: -14,
        ease: 'none',
        scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true },
      })
    }, el)

    return () => ctx.revert()
  }, [])

  // --- Card sync (video clock) -------------------------------------------
  useEffect(() => {
    const v = video.current
    if (!v) return

    const onTimeUpdate = () => {
      const t = v.currentTime
      const i = REEL_TIMESTAMPS.findIndex((c) => t >= c.start && t < c.end)
      const idx = i === -1 ? REEL_TIMESTAMPS.length - 1 : i
      const cut = REEL_TIMESTAMPS[idx]

      setCutProgress(Math.min(1, Math.max(0, (t - cut.start) / (cut.end - cut.start))))

      // Hard cut: swap the card the instant the footage crosses the boundary.
      if (idx !== activeRef.current) {
        activeRef.current = idx
        setActive(idx)
      }
    }

    v.addEventListener('timeupdate', onTimeUpdate)

    const tryPlay = () => {
      const p = v.play()
      if (p && typeof p.catch === 'function') p.catch(() => {})
    }
    tryPlay()
    document.addEventListener('click', tryPlay, { once: true })
    document.addEventListener('touchstart', tryPlay, { once: true })

    return () => {
      v.removeEventListener('timeupdate', onTimeUpdate)
      document.removeEventListener('click', tryPlay)
      document.removeEventListener('touchstart', tryPlay)
    }
  }, [])

  const cut = REEL_CUTS[active]

  return (
    // Shorter than it was: the pin should feel like a beat, not a hostage
    // situation. ~2.2 screens of scroll still lets the reel run.
    <section id="showreel" ref={section} className="relative h-[320vh] bg-paper">
      <div className="reel-stage sticky top-0 h-screen w-full overflow-hidden bg-paper">
        <img
          ref={bgPlate}
          src={ASSETS.textures.lines}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-[130%] w-full object-cover opacity-[0.06] invert"
        />

        {/* Split headline. Type never sits on the footage — it lives above and
            below the frame, and gets pushed to the viewport edges as it opens. */}
        <div className="pointer-events-none absolute inset-x-0 top-0 z-20 overflow-hidden">
          <div ref={headTop} className="shell pt-[86px]">
            <div className="flex items-end justify-between gap-6">
              <h2 className="display text-[clamp(2.4rem,7.8vw,7rem)]">Every type</h2>
              <span className="hidden pb-3 font-mono text-[11px] uppercase tracking-wider2 text-ink-dim md:block">
                4 examples · 20 sec
              </span>
            </div>
          </div>
        </div>

        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 overflow-hidden">
          <div ref={headBottom} className="shell pb-[46px]">
            <div className="flex items-start justify-between gap-6">
              <h2 className="display text-[clamp(1.7rem,4.8vw,4.1rem)] text-gold-deep">
                One price per size
              </h2>
              <span className="hidden pt-3 text-right font-mono text-[11px] uppercase tracking-wider2 text-ink-dim md:block">
                Scroll to open
              </span>
            </div>
          </div>
        </div>

        {/* The frame. Scroll scales this — nothing inside it is ever seeked. */}
        <div
          ref={frame}
          className="absolute inset-0 z-10 overflow-hidden bg-paper-soft will-change-transform"
          style={{ transform: 'scale(0.32)', borderRadius: '14px' }}
        >
          <video
            ref={video}
            className="h-full w-full object-cover"
            src={ASSETS.showreel}
            poster={ASSETS.showreelPoster}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            aria-label="Example animations: luxury estate, family residential, commercial and hospitality"
          />
        </div>

        <div
          ref={accentLine}
          className="absolute left-0 z-30 h-px w-full origin-left bg-gold"
          style={{ transform: 'scaleX(0)', top: '34%' }}
        />

        {/* --- Scroll affordances -------------------------------------------
            The stage is pinned, so the page appears stuck. These two elements
            are the only things telling the user their scrolling is working. */}

        {/* Progress through the pin, top of the viewport, always on top */}
        <div className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[3px] bg-ink/10">
          <div
            ref={scrollBar}
            className="h-full origin-left bg-gold"
            style={{ transform: 'scaleX(0)' }}
          />
        </div>

        {/* "Keep scrolling" — fades once they clearly are */}
        <div
          ref={scrollHint}
          className="pointer-events-none absolute inset-x-0 bottom-7 z-40 flex justify-center transition-opacity duration-300"
        >
          <span className="flex items-center gap-3 border border-ink/10 bg-paper px-5 py-3 font-mono text-[10px] font-semibold uppercase tracking-wider2 text-ink shadow-[0_10px_30px_-12px_rgba(0,0,0,0.45)]">
            Keep scrolling
            <svg
              width="10"
              height="14"
              viewBox="0 0 10 14"
              fill="none"
              aria-hidden="true"
              style={{ animation: 'reel-nudge 1.4s ease-in-out infinite' }}
            >
              <path d="M5 0v12M1 8l4 4 4-4" stroke="#8A6B14" strokeWidth="1.6" />
            </svg>
          </span>
        </div>

        <style>{`
          @keyframes reel-nudge {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(3px); }
          }
          @media (prefers-reduced-motion: reduce) {
            [style*="reel-nudge"] { animation: none !important; }
          }
        `}</style>

        {/* Chrome that only belongs on the full-bleed state */}
        <div className="reel-chrome pointer-events-none absolute inset-0 z-30 opacity-0">
          {/* Data card, bottom-left. Cuts out and in with the footage. */}
          <div className="absolute bottom-9 left-6 w-[min(430px,78vw)] md:left-10">
            <div className="border-l-2 border-gold bg-paper py-4 pl-5 pr-4 shadow-[0_10px_30px_-12px_rgba(0,0,0,0.45)]">
              <div className="flex items-baseline gap-4">
                <span className="font-mono text-[13px] font-semibold leading-none text-gold-deep">
                  {cut.cut}
                </span>
                <span className="font-mono text-[10px] uppercase leading-none tracking-wider2 text-ink-dim">
                  {cut.label}
                </span>
              </div>

              <div className="display mt-3 text-[clamp(1.9rem,4.4vw,3.4rem)] text-ink">{cut.figure}</div>

              <p className="mt-3 max-w-[330px] text-[13px] leading-[1.45] text-ink-dim">{cut.line}</p>
            </div>

            {/* Position within the current cut — driven by the video clock */}
            <div className="mt-3 flex items-center gap-2">
              {REEL_TIMESTAMPS.map((_, i) => (
                <div key={i} className="h-[2px] flex-1 bg-paper">
                  <div
                    className="h-full bg-gold"
                    style={{
                      width: i < active ? '100%' : i === active ? `${cutProgress * 100}%` : '0%',
                    }}
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="absolute bottom-9 right-6 hidden text-right md:block md:right-10">
            <div className="bg-paper px-3 py-2 shadow-[0_10px_30px_-12px_rgba(0,0,0,0.45)]">
              <div className="font-mono text-[10px] uppercase tracking-wider2 text-ink-dim">Runtime</div>
              <div className="display mt-1 text-[24px] text-ink">{REEL_DURATION.toFixed(1)}s</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
