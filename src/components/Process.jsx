import { useReveal } from '../hooks/useReveal'
import { PROCESS } from '../data/content'
import { ASSETS } from '../data/assets'

export default function Process() {
  const scope = useReveal({ stagger: 0.07 })

  return (
    <section id="process" ref={scope} className="relative overflow-hidden border-t border-ink-line bg-ink py-24 md:py-32">
      <img
        src={ASSETS.textures.lines}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-[0.09]"
      />

      <div className="shell relative">
        <div className="mb-16 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <div className="reveal mb-6 flex items-center gap-4">
              <span className="h-1.5 w-1.5 bg-acid" />
              <span className="eyebrow">How it works</span>
            </div>
            <h2 className="reveal display text-[clamp(2.4rem,7vw,5.8rem)]">
              Brief to master
              <br />
              in <span className="text-acid">five days</span>.
            </h2>
          </div>
          <p className="reveal max-w-[320px] text-[15px] leading-[1.55] text-bone-dim">
            Four steps. No production meetings, no mood boards, no revision spirals.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-px bg-ink-line sm:grid-cols-2 lg:grid-cols-4">
          {PROCESS.map((step) => (
            <div key={step.step} className="reveal group relative bg-ink p-8 transition-colors duration-200 hover:bg-ink-soft">
              <div className="mb-10 flex items-start justify-between">
                <span className="font-mono text-[12px] font-semibold text-acid">{step.step}</span>
                <span className="h-1.5 w-1.5 bg-ink-mute transition-colors duration-200 group-hover:bg-acid" />
              </div>
              <h3 className="display text-[clamp(1.6rem,2.6vw,2.2rem)]">{step.title}</h3>
              <p className="mt-4 text-[14px] leading-[1.55] text-bone-dim">{step.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
