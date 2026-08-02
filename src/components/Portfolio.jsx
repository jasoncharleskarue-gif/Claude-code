import { useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { PORTFOLIO, PORTFOLIO_FILTERS } from '../data/assets'
import { useReveal } from '../hooks/useReveal'

function Card({ item }) {
  const cardRef = useRef(null)
  const videoRef = useRef(null)
  const [hovered, setHovered] = useState(false)

  // 3D tilt tracked off the pointer's position within the card.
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
      data-cursor="View"
    >
      <div
        ref={cardRef}
        onPointerMove={onPointerMove}
        onPointerEnter={onEnter}
        onPointerLeave={onLeave}
        className="relative aspect-[16/10] w-full overflow-hidden bg-ink-soft transition-transform duration-200 ease-out will-change-transform"
        style={{ transform: 'perspective(1100px)' }}
      >
        <img
          src={item.still}
          alt={`${item.title}, ${item.location}`}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-200 ${
            hovered ? 'opacity-0' : 'opacity-100'
          }`}
          loading="lazy"
        />

        {/* The category clip itself plays on hover — muted, looping, no controls */}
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

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent" />

        <div className="pointer-events-none absolute left-4 top-4">
          <span className="bg-ink/80 px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider2 text-acid backdrop-blur-sm">
            {item.category}
          </span>
        </div>

        <div className="pointer-events-none absolute bottom-4 right-4 translate-y-2 opacity-0 transition-all duration-200 group-hover:translate-y-0 group-hover:opacity-100">
          <span className="bg-acid px-3 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider2 text-ink">
            {item.spec}
          </span>
        </div>
      </div>

      <div className="mt-5 flex items-start justify-between gap-6 border-t border-ink-line pt-4">
        <div>
          <h3 className="display text-[clamp(1.3rem,2.1vw,1.85rem)] transition-colors duration-200 group-hover:text-acid">
            {item.title}
          </h3>
          <div className="mt-2 text-[13px] text-bone-dim">{item.location}</div>
        </div>
        <div className="pt-1 text-right font-mono text-[10px] uppercase tracking-wider2 text-bone-dim">
          {item.meta}
        </div>
      </div>
    </motion.article>
  )
}

export default function Portfolio() {
  const scope = useReveal()
  const [filter, setFilter] = useState('All')

  const shown = filter === 'All' ? PORTFOLIO : PORTFOLIO.filter((p) => p.category === filter)

  return (
    <section id="portfolio" ref={scope} className="border-t border-ink-line bg-ink py-24 md:py-32">
      <div className="shell">
        <div className="mb-14 flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <div className="reveal mb-6 flex items-center gap-4">
              <span className="h-1.5 w-1.5 bg-acid" />
              <span className="eyebrow">Selected work</span>
            </div>
            <h2 className="reveal display text-[clamp(2.4rem,7vw,5.8rem)]">
              Recent
              <br />
              <span className="text-acid">deliveries</span>
            </h2>
          </div>

          <div className="reveal flex flex-wrap gap-2">
            {PORTFOLIO_FILTERS.map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`border px-5 py-2.5 font-mono text-[10px] uppercase tracking-wider2 transition-colors duration-200 ${
                  filter === f
                    ? 'border-acid bg-acid text-ink'
                    : 'border-ink-mute text-bone-dim hover:border-bone hover:text-bone'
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

        <p className="reveal mt-14 max-w-[560px] text-[14px] leading-[1.6] text-bone-dim">
          Hover any card to play the delivered cut. Every film above was shot, graded, and mastered in
          4K by our own crew — no outsourced edits, no licensed stock.
        </p>
      </div>
    </section>
  )
}
