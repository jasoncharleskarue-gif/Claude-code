import { useReveal } from '../hooks/useReveal'
import { STATS } from '../data/content'

/**
 * Industry research, presented as industry research. The heading and the
 * footnote both say so — these are not our numbers, and the page must never
 * imply they are.
 */
export default function Stats() {
  const scope = useReveal({ stagger: 0.04 })

  return (
    <section id="why-video" ref={scope} className="border-t border-paper-line bg-ink py-24 text-paper md:py-32">
      <div className="shell">
        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <div className="reveal mb-6 flex items-center gap-4">
              <span className="h-1.5 w-1.5 bg-gold" />
              <span className="font-mono text-[11px] uppercase tracking-wider2 text-paper/50">
                Why video — industry research
              </span>
            </div>
            <h2 className="reveal display text-[clamp(2.2rem,6vw,4.8rem)]">
              The case for
              <br />
              <span className="text-gold">moving images</span>.
            </h2>
          </div>
          <p className="reveal max-w-[300px] text-[15px] leading-[1.55] text-paper/60">
            Figures below are from published research on property video marketing across the industry.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-px bg-paper/15 sm:grid-cols-2 lg:grid-cols-4">
          {STATS.map((stat) => (
            <div key={stat.title} className="reveal bg-ink p-7">
              <div className="display text-[clamp(2rem,3.4vw,2.9rem)] text-gold">{stat.value}</div>
              <div className="mt-4 font-mono text-[10px] uppercase tracking-wider2 text-paper">
                {stat.title}
              </div>
              <p className="mt-2.5 text-[13px] leading-[1.5] text-paper/60">{stat.line}</p>
            </div>
          ))}

          {/* Fills the 8th cell on a 4-up grid and carries the CTA */}
          <div className="reveal flex flex-col justify-between bg-gold p-7 text-ink">
            <p className="text-[15px] font-medium leading-[1.4]">
              Your photos are already sitting there. Turn them into one of these.
            </p>
            <a href="#pricing" className="btn-ink mt-6 w-full hover:scale-[1.02]" data-cursor="Price it">
              See pricing
            </a>
          </div>
        </div>

        <p className="reveal mt-8 font-mono text-[10px] uppercase leading-[1.7] tracking-wider2 text-paper/35">
          Industry-wide figures from third-party research, not PROPERTYANIMATIONS performance data.
        </p>
      </div>
    </section>
  )
}
