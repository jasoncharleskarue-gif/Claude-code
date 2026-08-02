# Deployment files

Everything the server-rendered deployment needs that the static Vite SPA does
not. `npm run build` ignores this directory entirely; it is copied into the
TanStack Start app (React 19 on a Cloudflare Worker) at deploy time:

| This repo | Deployment path |
| --- | --- |
| `deploy/site.css` | `app/src/site/site.css` |
| `deploy/pricing.server.ts` | `app/src/lib/pricing.server.ts` |
| `deploy/api-checkout.ts` | `app/src/routes/api/checkout.ts` |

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

## Required secret

`STRIPE_SECRET_KEY` must be set on the deployment (Higgsfield: the
`website_secrets` tool; anywhere else: the platform's env settings). Without it
the route returns `503 not_configured` and the UI falls back to the enquiry form
instead of appearing broken.

Use a **restricted key** with write access to Checkout Sessions only — this route
needs nothing else.

## Not done yet

There is **no webhook**. Nothing on the server records that a payment
succeeded — the `?checkout=success` redirect is a UI acknowledgement and proves
nothing, since anyone can type it into the address bar. Fulfilment is currently
manual, from the Stripe dashboard.

To make it authoritative, add `app/src/routes/api/stripe-webhook.ts`, verify the
`Stripe-Signature` header against `STRIPE_WEBHOOK_SECRET`, and handle
`checkout.session.completed`.
