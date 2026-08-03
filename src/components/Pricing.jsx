import { useMemo, useState } from 'react'
import { useReveal } from '../hooks/useReveal'
import { ONE_OFF_TIERS, PRICING } from '../data/content'
import { startOneOffCheckout, startPlanCheckout } from '../lib/checkout'
import { selectOffer } from '../lib/selection'

/** Price ÷ videos. Arithmetic on the client's own numbers, not a claim. */
function perVideo(plan) {
  const v = plan.priceValue / plan.volume
  return v % 1 === 0 ? `£${v}` : `£${v.toFixed(2)}`
}

export default function Pricing() {
  const scope = useReveal({ stagger: 0.05 })
  const [tierIndex, setTierIndex] = useState(0)
  // `pending` holds whichever button is mid-request so only that one spins.
  const [pending, setPending] = useState(null)
  const [error, setError] = useState(null)

  const tier = ONE_OFF_TIERS[tierIndex]

  const buy = (key, run) => async () => {
    setError(null)
    setPending(key)
    try {
      await run()
      // On success the browser is redirected to Stripe, so this never resolves
      // back into a normal render — no need to clear `pending` on the happy path.
    } catch (err) {
      setError(err.message)
      setPending(null)
    }
  }
  const cheapestPlan = useMemo(
    () => PRICING.reduce((a, b) => (a.priceValue / a.volume <= b.priceValue / b.volume ? a : b)),
    []
  )
  const cheapestPerVideo = cheapestPlan.priceValue / cheapestPlan.volume

  return (
    <section id="pricing" ref={scope} className="border-t border-paper-line bg-paper py-24 md:py-32">
      <div className="shell">
        <div className="mb-16 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <div className="reveal mb-6 flex items-center gap-4">
              <span className="h-1.5 w-1.5 bg-gold" />
              <span className="eyebrow">Pricing</span>
            </div>
            <h2 className="reveal display text-[clamp(2.4rem,6.6vw,5.4rem)]">
              Buy one video,
              <br />
              or <span className="text-gold-deep">buy them monthly.</span>
            </h2>
          </div>
          <p className="reveal max-w-[330px] text-[15px] leading-[1.55] text-ink-dim">
            One-off videos are priced by floor area. Monthly plans aren't —{' '}
            <span className="font-semibold text-ink">any size property, no surcharge</span> — and they
            work out cheaper per video.
          </p>
        </div>

        {/* ---------------- One-off: the price calculator ---------------- */}
        <div className="reveal mb-8 grid grid-cols-1 border border-ink lg:grid-cols-12">
          <div className="border-b border-ink p-8 lg:col-span-7 lg:border-b-0 lg:border-r lg:p-10">
            <div className="font-mono text-[11px] uppercase tracking-wider2 text-ink-dim">
              One walkthrough video
            </div>
            <h3 className="display mt-5 text-[clamp(1.8rem,3.4vw,2.6rem)]">
              How big is the property?
            </h3>
            <p className="mt-4 max-w-[420px] text-[14px] leading-[1.55] text-ink-dim">
              Floor area is the only thing that sets the price. Pick a band to see the exact cost.
            </p>

            <label className="field-label mt-8" htmlFor="floor-area">
              Floor area
            </label>
            <select
              id="floor-area"
              className="field"
              value={tierIndex}
              onChange={(e) => setTierIndex(Number(e.target.value))}
            >
              {ONE_OFF_TIERS.map((t, i) => (
                <option key={t.label} value={i}>
                  {t.label} — £{t.price}
                </option>
              ))}
            </select>

            {/* Every band, visible — no hidden pricing */}
            <div className="mt-8 flex flex-wrap gap-1.5">
              {ONE_OFF_TIERS.map((t, i) => (
                <button
                  key={t.label}
                  onClick={() => setTierIndex(i)}
                  aria-pressed={i === tierIndex}
                  className={`border px-2.5 py-1.5 font-mono text-[10px] transition-colors duration-150 ${
                    i === tierIndex
                      ? 'border-ink bg-ink text-paper'
                      : 'border-paper-line text-ink-dim hover:border-gold hover:text-gold-deep'
                  }`}
                >
                  £{t.price}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-col justify-between bg-gold p-8 lg:col-span-5 lg:p-10">
            <div>
              <div className="font-mono text-[11px] uppercase tracking-wider2 text-ink/70">
                {tier.label}
              </div>
              <div className="display mt-5 text-[clamp(3.4rem,8vw,5.6rem)] text-ink">£{tier.price}</div>
              <p className="mt-4 max-w-[280px] text-[14px] leading-[1.5] text-ink/80">
                One walkthrough video for a property of {tier.label}. Paid once, no subscription.
              </p>
            </div>

            <div className="mt-9">
              <button
                onClick={buy('one-off', () => startOneOffCheckout(tierIndex))}
                disabled={pending === 'one-off'}
                className="btn-ink w-full hover:scale-[1.02] disabled:opacity-60"
                data-cursor="Order"
              >
                {pending === 'one-off' ? 'Opening checkout…' : `Pay £${tier.price}`}
              </button>

              {error && (
                <p className="mt-4 text-[12px] leading-[1.5] text-ink" role="alert">
                  {error}{' '}
                  <a href="#booking" className="underline">
                    Send an enquiry instead
                  </a>
                  .
                </p>
              )}

              {!error && (
                <p className="mt-4 font-mono text-[10px] uppercase leading-[1.6] tracking-wider2 text-ink/70">
                  Monthly plans have no floor-area limit
                  {tier.price > cheapestPerVideo
                    ? ` — ${cheapestPlan.name} works out at ${perVideo(cheapestPlan)} a video`
                    : ''}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* ---------------- Monthly plans ---------------- */}
        <div className="reveal mb-8 mt-20 flex items-center gap-4">
          <span className="h-1.5 w-1.5 bg-gold" />
          <span className="eyebrow">Monthly plans</span>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {PRICING.map((plan) => (
            <div
              key={plan.id}
              className={`reveal relative flex flex-col p-8 transition-transform duration-200 hover:-translate-y-1 md:p-9 ${
                plan.featured ? 'bg-ink text-paper' : 'border border-paper-line bg-paper text-ink'
              }`}
            >
              {plan.featured && (
                <span className="absolute right-8 top-8 font-mono text-[10px] font-semibold uppercase tracking-wider2 text-gold">
                  Most popular
                </span>
              )}

              <div
                className={`font-mono text-[11px] uppercase tracking-wider2 ${
                  plan.featured ? 'text-paper/60' : 'text-ink-dim'
                }`}
              >
                {plan.name}
              </div>

              <div className="mt-7 flex items-baseline gap-1">
                <span className="display text-[clamp(2.6rem,5vw,3.9rem)]">{plan.price}</span>
                <span className={`font-mono text-[12px] ${plan.featured ? 'text-paper/50' : 'text-ink-dim'}`}>
                  {plan.period}
                </span>
              </div>

              {/* Derived, not claimed: price ÷ volume */}
              <div className={`mt-3 font-mono text-[11px] uppercase tracking-wider2 ${plan.featured ? 'text-gold' : 'text-gold-deep'}`}>
                {perVideo(plan)} a video
              </div>

              <p className={`mt-5 text-[15px] font-medium leading-[1.45] ${plan.featured ? 'text-paper/85' : 'text-ink'}`}>
                {plan.volumeLabel}
              </p>

              {/* The single biggest reason to subscribe rather than buy one-off */}
              <div
                className={`mt-5 flex items-start gap-3 px-4 py-3 ${
                  plan.featured ? 'bg-gold text-ink' : 'bg-gold-soft text-ink'
                }`}
              >
                <span className="mt-[6px] h-1 w-1 shrink-0 bg-ink" />
                <span className="text-[13px] font-semibold leading-[1.4]">
                  Any size property — no floor-area limit, no size surcharge.
                </span>
              </div>

              <div className={`my-8 h-px w-full ${plan.featured ? 'bg-paper/20' : 'bg-paper-line'}`} />

              <ul className="flex flex-1 flex-col gap-3.5">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-3">
                    <span className="mt-[7px] h-1 w-1 shrink-0 bg-gold" />
                    <span className={`text-[14px] leading-[1.5] ${plan.featured ? 'text-paper/75' : 'text-ink-dim'}`}>
                      {f}
                    </span>
                  </li>
                ))}
              </ul>

              {/* Primary action sends them to the form with this plan already
                  chosen — we need the property details and photos either way. */}
              <button
                onClick={() => selectOffer({ kind: 'plan', planId: plan.id })}
                className={`mt-10 inline-flex items-center justify-center px-8 py-4 font-mono text-[12px] font-semibold uppercase tracking-wider2 transition-transform duration-200 hover:scale-[1.02] ${
                  plan.featured ? 'bg-gold text-ink' : 'border border-ink text-ink hover:bg-ink hover:text-paper'
                }`}
                data-cursor="Start"
              >
                {plan.cta}
              </button>

              <button
                onClick={buy(plan.id, () => startPlanCheckout(plan.id))}
                disabled={pending === plan.id}
                className={`mt-3 font-mono text-[10px] uppercase tracking-wider2 underline underline-offset-4 transition-colors disabled:opacity-60 ${
                  plan.featured ? 'text-paper/50 hover:text-gold' : 'text-ink-dim hover:text-gold-deep'
                }`}
              >
                {pending === plan.id ? 'Opening checkout…' : 'Or subscribe now'}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
