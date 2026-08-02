import { useReveal } from '../hooks/useReveal'
import { PROCESS } from '../data/content'

export default function Process() {
  const scope = useReveal({ stagger: 0.07 })

  return (
    <section id="process" ref={scope} className="border-t border-paper-line bg-paper-soft py-24 md:py-32">
      <div className="shell">
        <div className="mb-16 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <div className="reveal mb-6 flex items-center gap-4">
              <span className="h-1.5 w-1.5 bg-gold" />
              <span className="eyebrow">How it works</span>
            </div>
            <h2 className="reveal display text-[clamp(2.4rem,6.6vw,5.4rem)]">
              Four steps.
              <br />
              <span className="text-gold-deep">No shoot.</span>
            </h2>
          </div>
          <p className="reveal max-w-[320px] text-[15px] leading-[1.55] text-ink-dim">
            Nobody visits the property. The photos you already have are the whole input.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-px bg-paper-line sm:grid-cols-2 lg:grid-cols-4">
          {PROCESS.map((step) => (
            <div
              key={step.step}
              className="reveal group relative bg-paper-soft p-8 transition-colors duration-200 hover:bg-paper"
            >
              <div className="mb-10 flex items-start justify-between">
                <span className="font-mono text-[12px] font-semibold text-gold-deep">{step.step}</span>
                <span className="h-1.5 w-1.5 bg-paper-mute transition-colors duration-200 group-hover:bg-gold" />
              </div>
              <h3 className="display text-[clamp(1.5rem,2.5vw,2rem)]">{step.title}</h3>
              <p className="mt-4 text-[14px] leading-[1.55] text-ink-dim">{step.body}</p>
            </div>
          ))}
        </div>

        <div className="reveal mt-12">
          <a href="#pricing" className="btn-gold hover:scale-[1.03]" data-cursor="Price it">
            Get a price — from £160
          </a>
        </div>
      </div>
    </section>
  )
}
