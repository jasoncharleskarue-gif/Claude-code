import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { NAV } from '../data/content'
import { ASSETS } from '../data/assets'

export default function Nav() {
  const [solid, setSolid] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        solid ? 'border-b border-paper-line bg-paper/90 backdrop-blur-md' : 'border-b border-transparent'
      }`}
    >
      <div className="shell flex h-[72px] items-center justify-between">
        <a href="#top" className="flex items-center gap-3" aria-label="PROPERTYANIMATIONS home">
          <img src={ASSETS.logoMark} alt="" className="h-6 w-6 object-contain" />
          <span className="font-display text-[13px] font-extrabold uppercase tracking-[0.18em] text-ink">
            Property<span className="text-gold-deep">animations</span>
          </span>
        </a>

        <nav className="hidden items-center gap-9 md:flex">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="group relative font-mono text-[11px] uppercase tracking-wider2 text-ink-dim transition-colors hover:text-ink"
            >
              {item.label}
              <span className="absolute -bottom-1.5 left-0 h-px w-0 bg-gold transition-all duration-200 group-hover:w-full" />
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <a href="#pricing" className="hidden btn-gold !px-6 !py-3 hover:scale-[1.03] md:inline-flex">
            Get a price
          </a>
          <button
            onClick={() => setOpen((v) => !v)}
            className="flex h-9 w-9 flex-col items-center justify-center gap-[5px] md:hidden"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
          >
            <span className={`h-px w-5 bg-ink transition-transform ${open ? 'translate-y-[3px] rotate-45' : ''}`} />
            <span className={`h-px w-5 bg-ink transition-transform ${open ? '-translate-y-[3px] -rotate-45' : ''}`} />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-paper-line bg-paper md:hidden"
          >
            <div className="shell flex flex-col gap-1 py-6">
              {NAV.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="display py-2 text-[26px] text-ink hover:text-gold-deep"
                >
                  {item.label}
                </a>
              ))}
              <a href="#pricing" onClick={() => setOpen(false)} className="btn-gold mt-5 w-full">
                Get a price
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
