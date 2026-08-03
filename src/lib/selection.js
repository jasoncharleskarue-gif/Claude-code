/**
 * Carries a pricing choice from the Pricing section down to the Booking form.
 *
 * A custom event rather than context/prop-drilling: the two sections are
 * siblings far apart in the tree, and this is a one-way nudge, not shared state.
 */

const EVENT = 'pa:select-offer'

/**
 * @param {{ kind: 'plan', planId: string } | { kind: 'one-off', bandIndex: number }} offer
 */
export function selectOffer(offer) {
  window.dispatchEvent(new CustomEvent(EVENT, { detail: offer }))

  // Let the form mount its new state before we scroll, so the price panel
  // isn't mid-swap while the page is moving.
  requestAnimationFrame(() => {
    const target = document.getElementById('booking')
    if (!target) return

    // Lenis owns the scroll position when it's running; a native scroll here
    // would be immediately overridden by it.
    if (window.__lenis) {
      window.__lenis.scrollTo(target, { offset: -8, duration: 1.1 })
    } else {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  })
}

export function onOfferSelected(handler) {
  const listener = (e) => handler(e.detail)
  window.addEventListener(EVENT, listener)
  return () => window.removeEventListener(EVENT, listener)
}
