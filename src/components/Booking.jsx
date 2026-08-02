import { useState } from 'react'
import { useReveal } from '../hooks/useReveal'
import { PRICING } from '../data/content'
import { ASSETS } from '../data/assets'

const EMPTY = {
  name: '',
  email: '',
  property: '',
  propertyType: 'Luxury estate',
  package: 'growth',
  shootDate: '',
  message: '',
}

const PROPERTY_TYPES = [
  'Luxury estate',
  'Family residential',
  'Commercial / office',
  'Hospitality / short-let',
]

export default function Booking() {
  const scope = useReveal({ stagger: 0.05 })
  const [form, setForm] = useState(EMPTY)
  const [status, setStatus] = useState('idle') // idle | sending | sent | error

  const update = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }))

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
    <section id="booking" ref={scope} className="relative overflow-hidden border-t border-ink-line bg-ink py-24 md:py-32">
      <img
        src={ASSETS.textures.flare}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-0 h-[520px] w-[70%] object-cover opacity-30 mix-blend-screen"
      />

      <div className="shell relative grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <div className="reveal mb-6 flex items-center gap-4">
            <span className="h-1.5 w-1.5 bg-acid" />
            <span className="eyebrow">Booking & enquiries</span>
          </div>

          <h2 className="reveal display text-[clamp(2.4rem,6vw,4.8rem)]">
            Send the
            <br />
            address.
            <br />
            <span className="text-acid">We'll do the rest.</span>
          </h2>

          <p className="reveal mt-8 max-w-[380px] text-[15px] leading-[1.6] text-bone-dim">
            We reply within 4 working hours with a crew slot and a fixed quote. No discovery call
            unless you want one.
          </p>

          <dl className="reveal mt-12 flex flex-col gap-5 border-t border-ink-line pt-8">
            <div>
              <dt className="font-mono text-[10px] uppercase tracking-wider2 text-bone-dim">Direct</dt>
              <dd className="mt-1.5 text-[15px]">book@propertyanimations.studio</dd>
            </div>
            <div>
              <dt className="font-mono text-[10px] uppercase tracking-wider2 text-bone-dim">Studio</dt>
              <dd className="mt-1.5 text-[15px]">Unit 4, Bermondsey Works, London SE16</dd>
            </div>
          </dl>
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
                placeholder="Jane Okafor"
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
                placeholder="jane@agency.co.uk"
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
                placeholder="14 Ashgrove Terrace, Bristol BS6"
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
              <label className="field-label" htmlFor="package">
                Package interest
              </label>
              <select id="package" className="field" value={form.package} onChange={update('package')}>
                {PRICING.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name} — {p.price}/mo
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-2">
              <label className="field-label" htmlFor="shootDate">
                Preferred shoot date
              </label>
              <input
                id="shootDate"
                className="field"
                type="date"
                value={form.shootDate}
                onChange={update('shootDate')}
              />
            </div>

            <div className="md:col-span-2">
              <label className="field-label" htmlFor="message">
                Message
              </label>
              <textarea
                id="message"
                className="field resize-none"
                rows={3}
                value={form.message}
                onChange={update('message')}
                placeholder="Access details, deadline, anything specific you need in the cut."
              />
            </div>

            <div className="mt-4 flex flex-col gap-5 md:col-span-2 md:flex-row md:items-center md:justify-between">
              <button
                type="submit"
                disabled={status === 'sending'}
                className="btn-acid transition-transform hover:scale-[1.03] disabled:opacity-60"
              >
                {status === 'sending' ? 'Sending…' : 'Request a slot'}
              </button>

              <p className="font-mono text-[10px] uppercase tracking-wider2 text-bone-dim" role="status">
                {status === 'sent' && <span className="text-acid">Received — we'll reply within 4 working hours.</span>}
                {status === 'error' && <span className="text-acid">Something broke. Email us directly.</span>}
                {status === 'idle' && 'Reply within 4 working hours'}
                {status === 'sending' && 'Sending…'}
              </p>
            </div>
          </form>
        </div>
      </div>
    </section>
  )
}
