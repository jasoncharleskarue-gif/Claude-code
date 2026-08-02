import { createFileRoute } from "@tanstack/react-router";
import process from "node:process";
import {
  CURRENCY,
  findBand,
  findPlan,
} from "../../lib/pricing.server";

/**
 * Stripe Checkout session creation.
 *
 * The client posts WHAT is being bought, never how much it costs — the amount
 * is looked up server-side in pricing.server.ts. A tampered request can only
 * ever select a different valid product, never a different price.
 *
 * Called with the REST API over fetch rather than the `stripe` npm package:
 * the SDK needs a custom fetch HTTP client to work on workerd, and this is two
 * form-encoded fields either way.
 *
 * Env is read per-request (module-scope reads are undefined on Workers).
 */

const STRIPE_API = "https://api.stripe.com/v1/checkout_sessions";

function json(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
    },
  });
}

export const Route = createFileRoute("/api/checkout")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const secret = process.env.STRIPE_SECRET_KEY;
        if (!secret) {
          // Deliberately explicit: this is a setup problem, not a card problem.
          return json(
            {
              code: "not_configured",
              message:
                "Payments aren’t switched on yet. Send an enquiry and we’ll invoice you directly.",
            },
            503,
          );
        }

        let body: Record<string, unknown>;
        try {
          body = (await request.json()) as Record<string, unknown>;
        } catch {
          return json({ code: "bad_request", message: "Invalid request." }, 400);
        }

        const origin = new URL(request.url).origin;

        // Resolve the line item from OUR table, never from the request.
        let amount: number;
        let name: string;
        let recurring = false;

        if (body.kind === "one-off") {
          const band = findBand(body.bandIndex);
          if (!band) {
            return json({ code: "bad_request", message: "Unknown property size." }, 400);
          }
          amount = band.amount;
          name = `Walkthrough video — ${band.label}`;
        } else if (body.kind === "plan") {
          const plan = findPlan(body.planId);
          if (!plan) {
            return json({ code: "bad_request", message: "Unknown plan." }, 400);
          }
          amount = plan.amount;
          name = `${plan.name} — ${plan.videos} walkthrough videos a month`;
          recurring = true;
        } else {
          return json({ code: "bad_request", message: "Unknown purchase type." }, 400);
        }

        const form = new URLSearchParams();
        form.set("mode", recurring ? "subscription" : "payment");
        form.set("success_url", `${origin}/?checkout=success&session_id={CHECKOUT_SESSION_ID}`);
        form.set("cancel_url", `${origin}/?checkout=cancelled`);
        form.set("line_items[0][quantity]", "1");
        form.set("line_items[0][price_data][currency]", CURRENCY);
        form.set("line_items[0][price_data][unit_amount]", String(amount));
        form.set("line_items[0][price_data][product_data][name]", name);
        if (recurring) {
          form.set("line_items[0][price_data][recurring][interval]", "month");
        }
        // We need an address for VAT/receipts and an email to send the file to.
        form.set("billing_address_collection", "required");
        form.set("automatic_tax[enabled]", "false");

        let res: Response;
        try {
          res = await fetch(STRIPE_API, {
            method: "POST",
            headers: {
              Authorization: `Bearer ${secret}`,
              "Content-Type": "application/x-www-form-urlencoded",
              // Stripe replays a retried request with the same key instead of
              // creating a second session.
              "Idempotency-Key": crypto.randomUUID(),
            },
            body: form.toString(),
          });
        } catch {
          return json(
            { code: "upstream_unreachable", message: "Couldn’t reach the payment provider." },
            502,
          );
        }

        const data = (await res.json().catch(() => ({}))) as {
          url?: string;
          error?: { message?: string };
        };

        if (!res.ok || !data.url) {
          // Stripe's message can name the account/config — keep it out of the
          // browser and out of the logs.
          console.error("[checkout] stripe rejected session creation", res.status);
          return json(
            { code: "stripe_error", message: "Couldn’t start checkout. Please try again." },
            502,
          );
        }

        return json({ url: data.url });
      },
    },
  },
});
