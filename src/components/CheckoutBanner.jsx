import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { readCheckoutStatus, clearCheckoutStatus } from '../lib/checkout'

/**
 * Shown after Stripe redirects back. This is a UI acknowledgement only — the
 * authoritative record of a payment is the Stripe webhook / dashboard, never
 * this query parameter, which anyone can type into the address bar.
 */
export default function CheckoutBanner() {
  const [status, setStatus] = useState(null)

  useEffect(() => {
    const value = readCheckoutStatus()
    if (!value) return
    setStatus(value)
    clearCheckoutStatus()
  }, [])

  const dismiss = () => setStatus(null)

  return (
    <AnimatePresence>
      {status && (
        <motion.div
          initial={{ y: -80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -80, opacity: 0 }}
          transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-x-0 top-[72px] z-[90] px-6 md:px-10"
          role="status"
        >
          <div className="mx-auto flex max-w-grid items-center justify-between gap-6 border border-ink bg-paper px-6 py-5 shadow-[0_18px_40px_-24px_rgba(0,0,0,0.5)]">
            <div className="flex items-center gap-4">
              <span className={`h-1.5 w-1.5 shrink-0 ${status === 'success' ? 'bg-gold' : 'bg-paper-mute'}`} />
              <p className="text-[14px] leading-[1.5] text-ink">
                {status === 'success'
                  ? 'Payment received. Send your photos over and we’ll get started.'
                  : 'Checkout cancelled — nothing was charged.'}
              </p>
            </div>

            <div className="flex shrink-0 items-center gap-3">
              {status === 'success' && (
                <a href="#booking" className="btn-gold !px-5 !py-3">
                  Send photos
                </a>
              )}
              <button
                onClick={dismiss}
                className="font-mono text-[10px] uppercase tracking-wider2 text-ink-dim transition-colors hover:text-ink"
                aria-label="Dismiss"
              >
                Close
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
