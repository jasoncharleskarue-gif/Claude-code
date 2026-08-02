import { FOOTER } from '../data/content'
import { ASSETS } from '../data/assets'
import { useReveal } from '../hooks/useReveal'

export default function Footer() {
  const scope = useReveal({ stagger: 0.04 })
  const year = new Date().getFullYear()

  return (
    <footer ref={scope} className="border-t border-paper-line bg-paper">
      <div className="shell pb-12 pt-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          <div className="md:col-span-6">
            <div className="reveal flex items-center gap-3">
              <img src={ASSETS.logoMark} alt="" className="h-7 w-7 object-contain" />
              <span className="font-display text-[13px] font-extrabold uppercase tracking-[0.18em] text-ink">
                Property<span className="text-gold-deep">animations</span>
              </span>
            </div>
            <p className="reveal mt-6 max-w-[360px] text-[14px] leading-[1.6] text-ink-dim">
              {FOOTER.blurb}
            </p>
          </div>

          {FOOTER.columns.map((col) => (
            <nav key={col.title} className="reveal md:col-span-3">
              <div className="font-mono text-[10px] uppercase tracking-wider2 text-ink-dim">{col.title}</div>
              <ul className="mt-5 flex flex-col gap-3">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <a href={link.href} className="text-[14px] text-ink transition-colors hover:text-gold-deep">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <div className="reveal md:col-span-3">
            <div className="font-mono text-[10px] uppercase tracking-wider2 text-ink-dim">Start</div>
            <a href="#booking" className="btn-gold mt-5 w-full hover:scale-[1.02]">
              Order a video
            </a>
          </div>
        </div>

        {/* Oversized wordmark, cropped by the footer edge */}
        <div className="reveal mt-20 select-none overflow-hidden">
          <div className="display whitespace-nowrap text-[clamp(3rem,15.5vw,15rem)] leading-[0.8] text-paper-line">
            PROPERTYANIMATIONS
          </div>
        </div>

        <div className="mt-12 border-t border-paper-line pt-7">
          <span className="font-mono text-[10px] uppercase tracking-wider2 text-ink-dim">
            © {year} PROPERTYANIMATIONS
          </span>
        </div>
      </div>
    </footer>
  )
}
