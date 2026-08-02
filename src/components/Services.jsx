import { useReveal } from '../hooks/useReveal'
import { SERVICES } from '../data/content'
import { ASSETS } from '../data/assets'

const STILL_BY_ID = {
  luxury: ASSETS.stills.luxury,
  family: ASSETS.stills.family,
  commercial: ASSETS.stills.commercial,
  hospitality: ASSETS.stills.hospitality,
}

export default function Services() {
  const scope = useReveal({ stagger: 0.05 })

  return (
    <section id="services" ref={scope} className="border-t border-paper-line bg-paper-soft py-24 md:py-32">
      <div className="shell">
        <div className="mb-16 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <div className="reveal mb-6 flex items-center gap-4">
              <span className="h-1.5 w-1.5 bg-gold" />
              <span className="eyebrow">What we animate</span>
            </div>
            <h2 className="reveal display max-w-[900px] text-[clamp(2.4rem,6.6vw,5.4rem)]">
              Any property type.
              <br />
              <span className="text-gold-deep">Same process.</span>
            </h2>
          </div>
          <p className="reveal max-w-[330px] text-[15px] leading-[1.55] text-ink-dim">
            You send the photos you already have. We animate them. The property type changes what's in
            the frame, not how it works.
          </p>
        </div>

        <div className="border-t border-paper-line">
          {SERVICES.map((service) => (
            <article
              key={service.id}
              className="reveal group relative grid grid-cols-1 items-center gap-6 border-b border-paper-line py-9 md:grid-cols-12 md:gap-8"
            >
              <div className="pointer-events-none absolute right-0 top-1/2 hidden h-[128px] w-[216px] -translate-y-1/2 translate-x-6 overflow-hidden opacity-0 transition-all duration-300 ease-out group-hover:translate-x-0 group-hover:opacity-100 lg:block">
                <img
                  src={STILL_BY_ID[service.id]}
                  alt=""
                  aria-hidden="true"
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
              </div>

              <div className="md:col-span-1">
                <span className="font-mono text-[12px] font-semibold text-gold-deep">{service.index}</span>
              </div>

              <div className="md:col-span-4">
                <h3 className="display text-[clamp(1.7rem,3.2vw,2.5rem)] transition-colors duration-200 group-hover:text-gold-deep">
                  {service.title}
                </h3>
              </div>

              <div className="md:col-span-4">
                <p className="max-w-[400px] text-[15px] leading-[1.55] text-ink-dim">{service.body}</p>
              </div>

              <div className="md:col-span-3">
                <p className="max-w-[280px] text-[13px] leading-[1.5] text-ink">{service.detail}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
