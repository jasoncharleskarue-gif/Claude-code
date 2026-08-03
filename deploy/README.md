# Deployment files

Everything the server-rendered deployment needs that the static Vite SPA does
not. `npm run build` ignores this directory entirely; it is copied into the
TanStack Start app (React 19 on a Cloudflare Worker) at deploy time:

| This repo | Deployment path |
| --- | --- |
| `deploy/site.css` | `app/src/site/site.css` |
| `deploy/pricing.server.ts` | `app/src/lib/pricing.server.ts` |
| `deploy/api-checkout.ts` | `app/src/routes/api/checkout.ts` |
| `deploy/api-enquiry.ts` | `app/src/routes/api/enquiry.ts` |

`site.css` is the Tailwind **v4** (`@theme`) form of `src/index.css`, which is
Tailwind **v3** (`@apply`) — the SPA and the deployment run different Tailwind
majors. Change a colour or a component class in one and you must change it in
the other.

## Why the prices live here twice

`src/data/content.js` holds prices for **display**. `server/pricing.server.ts`
holds them in **pence** and is the only authority on what a card is charged.

The browser posts `{ kind: 'one-off', bandIndex: 9 }` or `{ kind: 'plan', planId:
'growth' }` — never an amount. The server resolves that to a price from its own
table, so a tampered request can select a different valid product but never a
different price.

**If you change a price, change it in both files.**

## Required secrets

Set on the deployment (Higgsfield: the `website_secrets` tool; anywhere else:
the platform's env settings). Both routes degrade gracefully when their key is
missing — they return `503 not_configured` and the UI falls back, rather than
appearing broken.

| Secret | Used by | Missing behaviour |
| --- | --- | --- |
| `STRIPE_SECRET_KEY` | `/api/checkout` | Button shows an error and points at the enquiry form |
| `RESEND_API_KEY` | `/api/enquiry` | Form opens the visitor's mail app, pre-filled |

For Stripe, use a **restricted key** with write access to Checkout Sessions,
Products and Prices — nothing else. (Products/Prices are needed because line
items are built inline rather than from pre-made Price objects.)

For Resend, note that `FROM_ADDRESS` in `api-enquiry.ts` currently uses Resend's
shared `onboarding@resend.dev` sender, which works immediately but is only
suitable for testing. Verify your own domain in Resend and change it — mail from
the shared sender is far more likely to land in spam.

Enquiries are emailed to the address in `ENQUIRY_TO` (`api-enquiry.ts`), with
`reply_to` set to the customer so hitting reply in the inbox reaches them.

## Not done yet

There is **no webhook**. Nothing on the server records that a payment
succeeded — the `?checkout=success` redirect is a UI acknowledgement and proves
nothing, since anyone can type it into the address bar. Fulfilment is currently
manual, from the Stripe dashboard.

To make it authoritative, add `app/src/routes/api/stripe-webhook.ts`, verify the
`Stripe-Signature` header against `STRIPE_WEBHOOK_SECRET`, and handle
`checkout.session.completed`.
