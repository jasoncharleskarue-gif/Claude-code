import { useEffect, useRef, useState } from 'react'
import { useReveal } from '../hooks/useReveal'
import { PRICING, ONE_OFF_TIERS } from '../data/content'
import { onOfferSelected } from '../lib/selection'
import { submitEnquiry, ENQUIRY_EMAIL } from '../lib/enquiry'

const PROPERTY_TYPES = [
  'Luxury estate',
  'Family residential',
  'Commercial / office',
  'Hospitality / short-let',
]

const EMPTY = {
  name: '',
  email: '',
  property: '',
  propertyType: PROPERTY_TYPES[0],
  floorArea: ONE_OFF_TIERS[0].label,
  package: 'one-off',
  photoLink: '',
  message: '',
}

export default function Booking() {
  const scope = useReveal({ stagger: 0.05 })
  const [form, setForm] = useState(EMPTY)
  const [status, setStatus] = useState('idle') // idle | sending | sent | error
  const [errorMessage, setErrorMessage] = useState('')
  const nameRef = useRef(null)

  const update = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }))

  // Choosing a plan or a size up in Pricing pre-fills this form and scrolls here.
  useEffect(
    () =>
      onOfferSelected((offer) => {
        if (offer.kind === 'plan') {
          setForm((f) => ({ ...f, package: offer.planId }))
        } else if (offer.kind === 'one-off') {
          const tier = ONE_OFF_TIERS[offer.bandIndex]
          setForm((f) => ({ ...f, package: 'one-off', floorArea: tier ? tier.label : f.floorArea }))
        }
        // Land the caret in the first empty field so they can just start typing.
        window.setTimeout(() => nameRef.current?.focus({ preventScroll: true }), 900)
      }),
    []
  )

  const isSubscription = form.package !== 'one-off'
  const selectedTier = ONE_OFF_TIERS.find((t) => t.label === form.floorArea)
  const selectedPlan = PRICING.find((p) => p.id === form.package)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('sending')
    setErrorMessage('')

    try {
      await submitEnquiry(form)
      setStatus('sent')
      setForm(EMPTY)
    } catch (err) {
      setStatus('error')
      setErrorMessage(err.message)
    }
  }

  return (
    <section id="booking" ref={scope} className="border-t border-paper-line bg-paper py-24 md:py-32">
      <div className="shell grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <div className="reveal mb-6 flex items-center gap-4">
            <span className="h-1.5 w-1.5 bg-gold" />
            <span className="eyebrow">Send your property</span>
          </div>

          <h2 className="reveal display text-[clamp(2.2rem,5.4vw,4.4rem)]">
            Send the photos.
            <br />
            <span className="text-gold-deep">Get the video.</span>
          </h2>

          <p className="reveal mt-8 max-w-[400px] text-[15px] leading-[1.6] text-ink-dim">
            Drop in a link to your photos — Google Drive, Dropbox, WeTransfer, whatever you already
            use.
          </p>

          {/* The thing most people don't realise they can skip */}
          <div className="reveal mt-6 max-w-[400px] border-l-2 border-gold bg-gold-soft px-5 py-4">
            <p className="text-[15px] font-semibold leading-[1.45] text-ink">
              Already listed? Just send the listing link.
            </p>
            <p className="mt-2 text-[14px] leading-[1.55] text-ink-dim">
              If your property is up on Rightmove, Zoopla, OnTheMarket, Realtor or anywhere else, and
              the photos you want used are already on that page — paste the link and you're done.
              Nothing to upload, nothing to gather.
            </p>
          </div>

          {/* What they've selected, echoed back before they commit */}
          <div className="reveal mt-10 border border-ink p-7">
            {isSubscription && selectedPlan ? (
              <>
                <div className="font-mono text-[10px] uppercase tracking-wider2 text-ink-dim">
                  {selectedPlan.name} plan
                </div>
                <div className="display mt-3 text-[clamp(2.2rem,4.6vw,3.2rem)]">
                  {selectedPlan.price}
                  <span className="font-mono text-[13px] font-normal text-ink-dim">/month</span>
                </div>
                <p className="mt-3 text-[13px] leading-[1.5] text-ink-dim">{selectedPlan.volumeLabel}.</p>
                <p className="mt-3 bg-gold-soft px-3 py-2 text-[13px] font-semibold leading-[1.4] text-ink">
                  No floor-area limit on any video.
                </p>
              </>
            ) : (
              selectedTier && (
                <>
                  <div className="font-mono text-[10px] uppercase tracking-wider2 text-ink-dim">
                    One video — {selectedTier.label}
                  </div>
                  <div className="display mt-3 text-[clamp(2.2rem,4.6vw,3.2rem)]">£{selectedTier.price}</div>
                  <p className="mt-3 text-[13px] leading-[1.5] text-ink-dim">
                    Paid once, no subscription.
                  </p>
                </>
              )
            )}
          </div>
        </div>

        <div className="lg:col-span-7">
          <form onSubmit={handleSubmit} className="reveal grid grid-cols-1 gap-x-8 gap-y-7 md:grid-cols-2">
            <div>
              <label className="field-label" htmlFor="name">
                Name
              </label>
              <input
                id="name"
                ref={nameRef}
                className="field"
                type="text"
                required
                value={form.name}
                onChange={update('name')}
              />
            </div>

            <div>
              <label className="field-label" htmlFor="email">
                Email
              </label>
              <input
                id="email"
                className="field"
                type="email"
                required
                value={form.email}
                onChange={update('email')}
              />
            </div>

            <div className="md:col-span-2">
              <label className="field-label" htmlFor="property">
                Property address
              </label>
              <input
                id="property"
                className="field"
                type="text"
                required
                value={form.property}
                onChange={update('property')}
              />
            </div>

            <div className="md:col-span-2">
              <label className="field-label" htmlFor="package">
                What do you want
              </label>
              <select id="package" className="field" value={form.package} onChange={update('package')}>
                <option value="one-off">One video — priced by floor area</option>
                {PRICING.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name} — {p.price}/mo, {p.volume} videos, any size property
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="field-label" htmlFor="propertyType">
                Property type
              </label>
              <select
                id="propertyType"
                className="field"
                value={form.propertyType}
                onChange={update('propertyType')}
              >
                {PROPERTY_TYPES.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="field-label" htmlFor="floorArea">
                {isSubscription ? 'Floor area (no limit on plans)' : 'Floor area — sets the price'}
              </label>
              <select
                id="floorArea"
                className="field"
                value={form.floorArea}
                onChange={update('floorArea')}
                disabled={isSubscription}
              >
                {ONE_OFF_TIERS.map((t) => (
                  <option key={t.label} value={t.label}>
                    {isSubscription ? t.label : `${t.label} — £${t.price}`}
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-2">
              <label className="field-label" htmlFor="photoLink">
                Your listing link — or a link to your photos
              </label>
              <input
                id="photoLink"
                className="field"
                type="url"
                required
                placeholder="Rightmove / Zoopla listing URL, or a Drive or Dropbox link"
                value={form.photoLink}
                onChange={update('photoLink')}
              />
              <p className="mt-2 font-mono text-[10px] uppercase leading-[1.6] tracking-wider2 text-ink-dim">
                A listing URL is enough if it already shows the photos you want used. Sharing links
                must be set to “anyone with the link can view”.
              </p>
            </div>

            <div className="md:col-span-2">
              <label className="field-label" htmlFor="message">
                Anything else
              </label>
              <textarea
                id="message"
                className="field resize-none"
                rows={3}
                value={form.message}
                onChange={update('message')}
              />
            </div>

            <div className="mt-4 flex flex-col gap-5 md:col-span-2 md:flex-row md:items-center md:justify-between">
              <button
                type="submit"
                disabled={status === 'sending'}
                className="btn-gold transition-transform hover:scale-[1.03] disabled:opacity-60"
              >
                {status === 'sending' ? 'Sending…' : 'Send my property'}
              </button>

              <div className="max-w-[330px] font-mono text-[10px] uppercase leading-[1.6] tracking-wider2 text-ink-dim" role="status">
                {status === 'sent' && (
                  <span className="text-gold-deep">Sent. We’ll reply to the email you gave us.</span>
                )}
                {status === 'error' && <span className="text-ink">{errorMessage}</span>}
                {status === 'idle' && `Goes straight to ${ENQUIRY_EMAIL}`}
                {status === 'sending' && 'Sending…'}
              </div>
            </div>
          </form>
        </div>
      </div>
    </section>
  )
}
