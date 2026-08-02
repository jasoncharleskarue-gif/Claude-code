/**
 * Canonical prices, in PENCE, server-side only.
 *
 * This is the authority for what a customer is charged. The browser sends only
 * an index or a plan id; it never sends an amount. Keep these in sync with
 * src/site/data/content.js (which is presentation only).
 */

export type OneOffBand = { label: string; amount: number };

export const ONE_OFF_BANDS: OneOffBand[] = [
  { label: "0–100 m²", amount: 16000 },
  { label: "101–200 m²", amount: 20000 },
  { label: "201–300 m²", amount: 24000 },
  { label: "301–400 m²", amount: 28000 },
  { label: "401–500 m²", amount: 32000 },
  { label: "501–600 m²", amount: 36000 },
  { label: "601–700 m²", amount: 40000 },
  { label: "701–800 m²", amount: 44000 },
  { label: "801–900 m²", amount: 48000 },
  { label: "901–1,000 m²", amount: 52000 },
  { label: "1,001–1,100 m²", amount: 56000 },
  { label: "1,101–1,200 m²", amount: 60000 },
  { label: "1,201–1,300 m²", amount: 64000 },
  { label: "1,301–1,400 m²", amount: 68000 },
  { label: "1,401–1,500 m²", amount: 72000 },
];

export type Plan = { id: string; name: string; amount: number; videos: number };

export const PLANS: Plan[] = [
  { id: "starter", name: "Starter", amount: 37000, videos: 3 },
  { id: "growth", name: "Growth", amount: 90000, videos: 10 },
  { id: "full", name: "Full", amount: 185000, videos: 25 },
];

export const CURRENCY = "gbp";

export function findPlan(id: unknown): Plan | undefined {
  return typeof id === "string" ? PLANS.find((p) => p.id === id) : undefined;
}

export function findBand(index: unknown): OneOffBand | undefined {
  return Number.isInteger(index) &&
    (index as number) >= 0 &&
    (index as number) < ONE_OFF_BANDS.length
    ? ONE_OFF_BANDS[index as number]
    : undefined;
}
