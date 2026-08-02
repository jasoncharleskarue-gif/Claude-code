import { useState } from 'react'
import { useReveal } from '../hooks/useReveal'
import { PRICING, ONE_OFF_TIERS } from '../data/content'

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

  const update = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }))

  const selectedTier = ONE_OFF_TIERS.find((t) => t.label === form.floorArea)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('sending')

    // ---------------------------------------------------------------------
    // PLACEHOLDER SUBMIT HANDLER — no backend is wired up.
    //
    // Replace the block below with a real submission. Either works:
    //
    //   1. A form service, e.g. Formspree:
    //        const res = await fetch('https://formspree.io/f/<FORM_ID>', {
    //          method: 'POST',
    //          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    //          body: JSON.stringify(form),
    //        })
    //        if (!res.ok) throw new Error('Submit failed')
    //
    //   2. Your own API route (Vercel / Netlify / Express):
    //        const res = await fetch('/api/enquiry', {
    //          method: 'POST',
    //          headers: { 'Content-Type': 'application/json' },
    //          body: JSON.stringify(form),
    //        })
    //        if (!res.ok) throw new Error('Submit failed')
    //
    // Photos: this form collects a LINK to the images rather than uploading
    // them, because there is no storage behind it. If you want real uploads,
    // wire an <input type="file"> to S3/R2/Uploadthing and post the keys here.
    //
    // Whichever you pick, keep the setStatus('sent') / setStatus('error')
    // calls so the UI states below still work.
    // ---------------------------------------------------------------------
    try {
      // eslint-disable-next-line no-console
      console.log('[PROPERTYANIMATIONS] enquiry (not submitted — no backend):', form)
      await new Promise((r) => setTimeout(r, 650))
      setStatus('sent')
      setForm(EMPTY)
    } catch (err) {
      setStatus('error')
    }
  }

  return (
    <section id="booking" ref={scope} className="border-t border-paper-line bg-paper py-24 md:py-32">
      <div className="shell grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <div className="reveal mb-6 flex items-center gap-4">
            <span className="h-1.5 w-1.5 bg-gold" />
            <span className="eyebrow">Order a video</span>
          </div>

          <h2 className="reveal display text-[clamp(2.2rem,5.4vw,4.4rem)]">
            Send the photos.
            <br />
            <span className="text-gold-deep">Get the video.</span>
          </h2>

          <p className="reveal mt-8 max-w-[380px] text-[15px] leading-[1.6] text-ink-dim">
            Tell us the property size and where the photos are. That's everything we need to start.
          </p>

          {/* Live price echo — reassurance before they commit */}
          {form.package === 'one-off' && selectedTier && (
            <div className="reveal mt-10 border border-ink p-7">
              <div className="font-mono text-[10px] uppercase tracking-wider2 text-ink-dim">
                Your price — {selectedTier.label}
              </div>
              <div className="display mt-3 text-[clamp(2.4rem,5vw,3.4rem)]">£{selectedTier.price}</div>
              <p className="mt-3 text-[13px] leading-[1.5] text-ink-dim">
                One walkthrough video. Paid once, no subscription.
              </p>
            </div>
          )}
        </div>

        <div className="lg:col-span-7">
          <form onSubmit={handleSubmit} className="reveal grid grid-cols-1 gap-x-8 gap-y-7 md:grid-cols-2">
            <div>
              <label className="field-label" htmlFor="name">
                Name
              </label>
              <input
                id="name"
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
                Floor area — sets the price
              </label>
              <select id="floorArea" className="field" value={form.floorArea} onChange={update('floorArea')}>
                {ONE_OFF_TIERS.map((t) => (
                  <option key={t.label} value={t.label}>
                    {t.label} — £{t.price}
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-2">
              <label className="field-label" htmlFor="package">
                What do you want
              </label>
              <select id="package" className="field" value={form.package} onChange={update('package')}>
                <option value="one-off">One video — priced by floor area</option>
                {PRICING.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name} — {p.price}/mo, {p.volume} videos a month
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-2">
              <label className="field-label" htmlFor="photoLink">
                Link to your photos
              </label>
              <input
                id="photoLink"
                className="field"
                type="url"
                placeholder="Dropbox, Google Drive, WeTransfer, or your listing URL"
                value={form.photoLink}
                onChange={update('photoLink')}
              />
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
                {status === 'sending' ? 'Sending…' : 'Order my video'}
              </button>

              <p className="font-mono text-[10px] uppercase tracking-wider2 text-ink-dim" role="status">
                {status === 'sent' && <span className="text-gold-deep">Received — we'll be in touch.</span>}
                {status === 'error' && <span className="text-gold-deep">Something broke. Try again.</span>}
                {status === 'sending' && 'Sending…'}
              </p>
            </div>
          </form>
        </div>
      </div>
    </section>
  )
}
