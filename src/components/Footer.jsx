import { FOOTER } from '../data/content'
import { ASSETS } from '../data/assets'
import { useReveal } from '../hooks/useReveal'

export default function Footer() {
  const scope = useReveal({ stagger: 0.04 })
  const year = new Date().getFullYear()

  return (
    <footer ref={scope} className="relative overflow-hidden border-t border-ink-line bg-ink">
      <img
        src={ASSETS.textures.trail}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[240px] w-full object-cover opacity-25 mix-blend-screen"
      />

      <div className="shell relative pb-12 pt-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="reveal flex items-center gap-3">
              <img src={ASSETS.logoMark} alt="" className="h-7 w-7 object-contain" />
              <span className="font-display text-[13px] font-extrabold uppercase tracking-[0.18em]">
                Property<span className="text-acid">animations</span>
              </span>
            </div>
            <p className="reveal mt-6 max-w-[340px] text-[14px] leading-[1.6] text-bone-dim">{FOOTER.blurb}</p>
          </div>

          {FOOTER.columns.map((col) => (
            <nav key={col.title} className="reveal md:col-span-2">
              <div className="font-mono text-[10px] uppercase tracking-wider2 text-bone-dim">{col.title}</div>
              <ul className="mt-5 flex flex-col gap-3">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <a href={link.href} className="text-[14px] text-bone transition-colors hover:text-acid">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <div className="reveal md:col-span-3">
            <div className="font-mono text-[10px] uppercase tracking-wider2 text-bone-dim">Contact</div>
            <ul className="mt-5 flex flex-col gap-3 text-[14px]">
              <li>
                <a href={`mailto:${FOOTER.email}`} className="transition-colors hover:text-acid">
                  {FOOTER.email}
                </a>
              </li>
              <li>
                <a href={`tel:${FOOTER.phone.replace(/\s/g, '')}`} className="transition-colors hover:text-acid">
                  {FOOTER.phone}
                </a>
              </li>
              <li className="text-bone-dim">{FOOTER.address}</li>
            </ul>
          </div>
        </div>

        {/* Oversized wordmark, cropped by the footer edge */}
        <div className="reveal mt-20 select-none overflow-hidden">
          <div className="display whitespace-nowrap text-[clamp(3rem,15.5vw,15rem)] leading-[0.8] text-ink-line">
            PROPERTYANIMATIONS
          </div>
        </div>

        <div className="mt-12 flex flex-col justify-between gap-4 border-t border-ink-line pt-7 md:flex-row md:items-center">
          <span className="font-mono text-[10px] uppercase tracking-wider2 text-bone-dim">
            © {year} PROPERTYANIMATIONS Ltd — Registered in England 11482207
          </span>
          <span className="font-mono text-[10px] uppercase tracking-wider2 text-bone-dim">
            All footage shot and graded in-house
          </span>
        </div>
      </div>
    </footer>
  )
}
