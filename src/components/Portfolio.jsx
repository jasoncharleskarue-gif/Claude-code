import { useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { PORTFOLIO, PORTFOLIO_FILTERS } from '../data/assets'
import { useReveal } from '../hooks/useReveal'

function Card({ item }) {
  const cardRef = useRef(null)
  const videoRef = useRef(null)
  const [hovered, setHovered] = useState(false)

  const onPointerMove = (e) => {
    const el = cardRef.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const r = el.getBoundingClientRect()
    const px = (e.clientX - r.left) / r.width - 0.5
    const py = (e.clientY - r.top) / r.height - 0.5
    el.style.transform = `perspective(1100px) rotateY(${px * 11}deg) rotateX(${-py * 11}deg) translateZ(14px)`
  }

  const reset = () => {
    const el = cardRef.current
    if (el) el.style.transform = 'perspective(1100px) rotateY(0deg) rotateX(0deg) translateZ(0)'
  }

  const onEnter = () => {
    setHovered(true)
    const v = videoRef.current
    if (v) {
      const p = v.play()
      if (p && typeof p.catch === 'function') p.catch(() => {})
    }
  }

  const onLeave = () => {
    setHovered(false)
    reset()
    const v = videoRef.current
    if (v) v.pause()
  }

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 26 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -14 }}
      transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
      className="group"
      data-cursor="Hover"
    >
      <div
        ref={cardRef}
        onPointerMove={onPointerMove}
        onPointerEnter={onEnter}
        onPointerLeave={onLeave}
        className="relative aspect-[16/10] w-full overflow-hidden border border-paper-line bg-paper-soft transition-transform duration-200 ease-out will-change-transform"
        style={{ transform: 'perspective(1100px)' }}
      >
        {/* The still is the photo a client sends. */}
        <img
          src={item.still}
          alt={`${item.title} — source photograph`}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-200 ${
            hovered ? 'opacity-0' : 'opacity-100'
          }`}
          loading="lazy"
        />

        {/* The clip is the animation made from it. */}
        <video
          ref={videoRef}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-200 ${
            hovered ? 'opacity-100' : 'opacity-0'
          }`}
          src={item.clip}
          poster={item.still}
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden="true"
        />

        <div className="pointer-events-none absolute left-4 top-4">
          <span className="bg-paper/90 px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider2 text-ink backdrop-blur-sm">
            {item.category}
          </span>
        </div>

        <div className="pointer-events-none absolute bottom-4 right-4">
          <span
            className={`px-3 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider2 transition-colors duration-200 ${
              hovered ? 'bg-gold text-ink' : 'bg-paper/90 text-ink-dim backdrop-blur-sm'
            }`}
          >
            {hovered ? 'Animation' : 'Photo — hover to animate'}
          </span>
        </div>
      </div>

      <div className="mt-5 border-t border-paper-line pt-4">
        <h3 className="display text-[clamp(1.3rem,2.1vw,1.8rem)] transition-colors duration-200 group-hover:text-gold-deep">
          {item.title}
        </h3>
        <p className="mt-2 text-[13px] leading-[1.5] text-ink-dim">{item.caption}</p>
      </div>
    </motion.article>
  )
}

export default function Portfolio() {
  const scope = useReveal()
  const [filter, setFilter] = useState('All')

  const shown = filter === 'All' ? PORTFOLIO : PORTFOLIO.filter((p) => p.category === filter)

  return (
    <section id="portfolio" ref={scope} className="border-t border-paper-line bg-paper py-24 md:py-32">
      <div className="shell">
        <div className="mb-14 flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <div className="reveal mb-6 flex items-center gap-4">
              <span className="h-1.5 w-1.5 bg-gold" />
              <span className="eyebrow">Examples</span>
            </div>
            <h2 className="reveal display text-[clamp(2.4rem,6.6vw,5.4rem)]">
              A photo in.
              <br />
              <span className="text-gold-deep">A walkthrough out.</span>
            </h2>
          </div>

          <div className="reveal flex flex-wrap gap-2">
            {PORTFOLIO_FILTERS.map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`border px-5 py-2.5 font-mono text-[10px] uppercase tracking-wider2 transition-colors duration-200 ${
                  filter === f
                    ? 'border-ink bg-ink text-paper'
                    : 'border-paper-line text-ink-dim hover:border-gold hover:text-gold-deep'
                }`}
                aria-pressed={filter === f}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <motion.div layout className="grid grid-cols-1 gap-x-8 gap-y-14 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {shown.map((item) => (
              <Card key={item.id} item={item} />
            ))}
          </AnimatePresence>
        </motion.div>

        <p className="reveal mt-14 max-w-[560px] text-[14px] leading-[1.6] text-ink-dim">
          These are demonstration pieces, not client work. Each one starts from a single still — the
          kind of photo already on a listing — and ends as the animation you see on hover.
        </p>
      </div>
    </section>
  )
}
