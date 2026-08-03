/**
 * Enquiry submission — client half.
 *
 * Posts to /api/enquiry, which emails the submission to ENQUIRY_EMAIL.
 *
 * If that endpoint isn't available (static build) or isn't configured yet (no
 * email provider key on the deployment), we fall back to opening the visitor's
 * mail client with the whole enquiry pre-filled. That is deliberately not
 * silent: the enquiry still reaches the business either way, which matters more
 * than the mechanism being elegant.
 */

export const ENQUIRY_EMAIL = 'propertyanimations@gmail.com'
export const ENQUIRY_ENDPOINT = '/api/enquiry'

const PACKAGE_LABELS = {
  'one-off': 'One video (priced by floor area)',
  starter: 'Starter plan — £370/mo',
  growth: 'Growth plan — £900/mo',
  full: 'Full plan — £1,850/mo',
}

function asPlainText(form) {
  const isPlan = form.package !== 'one-off'
  return [
    `Name:            ${form.name}`,
    `Email:           ${form.email}`,
    `Property:        ${form.property}`,
    `Property type:   ${form.propertyType}`,
    `Package:         ${PACKAGE_LABELS[form.package] || form.package}`,
    `Floor area:      ${isPlan ? `${form.floorArea} (plan — no size limit)` : form.floorArea}`,
    `Photos:          ${form.photoLink}`,
    '',
    'Message:',
    form.message || '(none)',
  ].join('\n')
}

/** Opens the visitor's mail client with everything filled in. */
function openMailFallback(form) {
  const subject = `Property video enquiry — ${form.property || 'new enquiry'}`
  const href =
    `mailto:${ENQUIRY_EMAIL}` +
    `?subject=${encodeURIComponent(subject)}` +
    `&body=${encodeURIComponent(asPlainText(form))}`
  window.location.href = href
}

export async function submitEnquiry(form) {
  let res
  try {
    res = await fetch(ENQUIRY_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    })
  } catch {
    openMailFallback(form)
    throw new Error('Opened your email app instead — just hit send.')
  }

  // A static host answers the endpoint with the SPA's index.html, not JSON.
  const contentType = res.headers.get('content-type') || ''
  if (!contentType.includes('application/json')) {
    openMailFallback(form)
    throw new Error('Opened your email app instead — just hit send.')
  }

  const data = await res.json().catch(() => ({}))

  if (!res.ok) {
    // 503 = email provider not configured on the deployment yet.
    if (res.status === 503) {
      openMailFallback(form)
      throw new Error('Opened your email app instead — just hit send.')
    }
    throw new Error(data.message || `Couldn’t send that. Email us at ${ENQUIRY_EMAIL}.`)
  }

  return data
}
