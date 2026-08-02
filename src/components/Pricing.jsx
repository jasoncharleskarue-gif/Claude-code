import { useReveal } from '../hooks/useReveal'
import { PRICING } from '../data/content'

export default function Pricing() {
  const scope = useReveal({ stagger: 0.07 })

  return (
    <section id="pricing" ref={scope} className="border-t border-ink-line bg-ink py-24 md:py-32">
      <div className="shell">
        <div className="mb-16 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <div className="reveal mb-6 flex items-center gap-4">
              <span className="h-1.5 w-1.5 bg-acid" />
              <span className="eyebrow">Packages — monthly, rolling</span>
            </div>
            <h2 className="reveal display text-[clamp(2.4rem,7vw,5.8rem)]">
              Three plans.
              <br />
              <span className="text-acid">No lock-in.</span>
            </h2>
          </div>
          <p className="reveal max-w-[320px] text-[15px] leading-[1.55] text-bone-dim">
            Billed monthly, cancel with 30 days' notice. Unused films roll over once.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {PRICING.map((plan) => (
            <div
              key={plan.id}
              className={`reveal group relative flex flex-col p-8 transition-transform duration-200 hover:-translate-y-1 md:p-9 ${
                plan.featured
                  ? 'bg-acid text-ink'
                  : 'border border-ink-line bg-ink-soft text-bone hover:border-ink-mute'
              }`}
            >
              {plan.featured && (
                <span className="absolute right-8 top-8 font-mono text-[10px] font-semibold uppercase tracking-wider2">
                  Most booked
                </span>
              )}

              <div
                className={`font-mono text-[11px] uppercase tracking-wider2 ${
                  plan.featured ? 'text-ink/70' : 'text-bone-dim'
                }`}
              >
                {plan.name}
              </div>

              <div className="mt-7 flex items-baseline gap-1">
                <span className="display text-[clamp(2.8rem,5.4vw,4.2rem)]">{plan.price}</span>
                <span
                  className={`font-mono text-[12px] ${plan.featured ? 'text-ink/60' : 'text-bone-dim'}`}
                >
                  {plan.period}
                </span>
              </div>

              <p
                className={`mt-4 text-[15px] font-medium leading-[1.45] ${
                  plan.featured ? 'text-ink/85' : 'text-bone'
                }`}
              >
                {plan.volume}
              </p>

              <div className={`my-8 h-px w-full ${plan.featured ? 'bg-ink/20' : 'bg-ink-line'}`} />

              <ul className="flex flex-1 flex-col gap-3.5">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-3">
                    <span
                      className={`mt-[7px] h-1 w-1 shrink-0 ${plan.featured ? 'bg-ink' : 'bg-acid'}`}
                    />
                    <span
                      className={`text-[14px] leading-[1.5] ${
                        plan.featured ? 'text-ink/80' : 'text-bone-dim'
                      }`}
                    >
                      {f}
                    </span>
                  </li>
                ))}
              </ul>

              <a
                href="#booking"
                className={`mt-10 inline-flex items-center justify-center px-8 py-4 font-mono text-[12px] font-semibold uppercase tracking-wider2 transition-transform duration-200 hover:scale-[1.02] ${
                  plan.featured
                    ? 'bg-ink text-acid'
                    : 'border border-ink-mute text-bone hover:border-acid hover:text-acid'
                }`}
              >
                {plan.cta}
              </a>
            </div>
          ))}
        </div>

        <p className="reveal mt-10 font-mono text-[11px] uppercase tracking-wider2 text-bone-dim">
          All tiers: 4K master + portal file · 2 revisions · travel included within 40 miles of London
        </p>
      </div>
    </section>
  )
}
