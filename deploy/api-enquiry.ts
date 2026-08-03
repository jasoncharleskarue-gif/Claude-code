import { createFileRoute } from "@tanstack/react-router";
import process from "node:process";

/**
 * Enquiry → email.
 *
 * Sends each submission to ENQUIRY_TO via Resend. Needs one secret on the
 * deployment: RESEND_API_KEY. Without it the route returns 503 and the client
 * falls back to opening the visitor's mail app, so enquiries are never lost.
 *
 * FROM_ADDRESS must be on a domain verified in Resend. Until a domain is
 * verified, Resend's shared onboarding sender works for testing.
 */

const ENQUIRY_TO = "propertyanimations@gmail.com";
const FROM_ADDRESS = "PROPERTYANIMATIONS <onboarding@resend.dev>";
const RESEND_API = "https://api.resend.com/emails";

const PACKAGE_LABELS: Record<string, string> = {
  "one-off": "One video (priced by floor area)",
  starter: "Starter plan — £370/mo",
  growth: "Growth plan — £900/mo",
  full: "Full plan — £1,850/mo",
};

function json(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
    },
  });
}

/** Trims and caps a field so a bot can't post a megabyte into an email. */
function clean(value: unknown, max = 500): string {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export const Route = createFileRoute("/api/enquiry")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const apiKey = process.env.RESEND_API_KEY;
        if (!apiKey) {
          return json(
            {
              code: "not_configured",
              message: "Email delivery isn’t configured yet.",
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

        const name = clean(body.name, 120);
        const email = clean(body.email, 200);
        const property = clean(body.property, 300);
        const propertyType = clean(body.propertyType, 80);
        const floorArea = clean(body.floorArea, 80);
        const pkg = clean(body.package, 40);
        const photoLink = clean(body.photoLink, 1000);
        const message = clean(body.message, 4000);

        if (!name || !email || !property || !photoLink) {
          return json(
            { code: "bad_request", message: "Please fill in every required field." },
            400,
          );
        }
        if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
          return json({ code: "bad_request", message: "That email doesn’t look right." }, 400);
        }

        const isPlan = pkg !== "one-off";
        const rows: Array<[string, string]> = [
          ["Name", name],
          ["Email", email],
          ["Property", property],
          ["Property type", propertyType],
          ["Package", PACKAGE_LABELS[pkg] ?? pkg],
          ["Floor area", isPlan ? `${floorArea} (plan — no size limit)` : floorArea],
          ["Photos", photoLink],
        ];

        const html = [
          `<h2 style="font-family:sans-serif">New property enquiry</h2>`,
          `<table style="font-family:sans-serif;font-size:14px;border-collapse:collapse">`,
          ...rows.map(
            ([k, v]) =>
              `<tr><td style="padding:6px 16px 6px 0;color:#666">${k}</td><td style="padding:6px 0"><strong>${escapeHtml(v)}</strong></td></tr>`,
          ),
          `</table>`,
          message
            ? `<p style="font-family:sans-serif;font-size:14px"><strong>Message</strong><br>${escapeHtml(message).replace(/\n/g, "<br>")}</p>`
            : "",
        ].join("");

        let res: Response;
        try {
          res = await fetch(RESEND_API, {
            method: "POST",
            headers: {
              Authorization: `Bearer ${apiKey}`,
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              from: FROM_ADDRESS,
              to: [ENQUIRY_TO],
              // So hitting reply in the inbox goes to the customer.
              reply_to: email,
              subject: `Property video enquiry — ${property}`,
              html,
            }),
          });
        } catch {
          return json(
            { code: "upstream_unreachable", message: "Couldn’t send that. Please try again." },
            502,
          );
        }

        if (!res.ok) {
          console.error("[enquiry] resend rejected the send", res.status);
          return json(
            { code: "send_failed", message: "Couldn’t send that. Please try again." },
            502,
          );
        }

        return json({ ok: true });
      },
    },
  },
});
