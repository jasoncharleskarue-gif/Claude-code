/**
 * Stripe Checkout — client half.
 *
 * The browser never sends a price. It sends WHICH thing is being bought (a
 * floor-area band index, or a plan id) and the server looks the amount up in
 * its own table. That means a tampered request can't change what is charged.
 *
 * The endpoint is a TanStack Start server route that only exists on the
 * server-rendered deployment. On a static host (plain `vite build` output)
 * there is no /api/checkout, so this resolves to a `not_configured` error and
 * the UI says so rather than failing silently.
 */

export const CHECKOUT_ENDPOINT = '/api/checkout'

async function post(payload) {
  let res
  try {
    res = await fetch(CHECKOUT_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    })
  } catch {
    throw new Error('Could not reach the payment service. Check your connection and try again.')
  }

  // A static host answers /api/checkout with the SPA's index.html, not JSON.
  const contentType = res.headers.get('content-type') || ''
  if (!contentType.includes('application/json')) {
    throw new Error('Payments are not enabled on this deployment.')
  }

  const data = await res.json().catch(() => ({}))

  if (!res.ok || !data.url) {
    throw new Error(data.message || 'Could not start checkout. Please try again.')
  }

  return data.url
}

/** Buy a single walkthrough video. `bandIndex` indexes ONE_OFF_TIERS. */
export async function startOneOffCheckout(bandIndex) {
  const url = await post({ kind: 'one-off', bandIndex })
  window.location.assign(url)
}

/** Subscribe to a monthly plan. `planId` is one of starter | growth | full. */
export async function startPlanCheckout(planId) {
  const url = await post({ kind: 'plan', planId })
  window.location.assign(url)
}

/** Reads the ?checkout= flag Stripe sends us back with. */
export function readCheckoutStatus() {
  if (typeof window === 'undefined') return null
  const value = new URLSearchParams(window.location.search).get('checkout')
  return value === 'success' || value === 'cancelled' ? value : null
}

/** Drops ?checkout= (and ?session_id=) so a refresh doesn't re-show the banner. */
export function clearCheckoutStatus() {
  if (typeof window === 'undefined') return
  const url = new URL(window.location.href)
  url.searchParams.delete('checkout')
  url.searchParams.delete('session_id')
  window.history.replaceState({}, '', url.pathname + url.search + url.hash)
}
