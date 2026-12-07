import { formatPrice } from "@/lib/khmer";
import type { Lang } from "@/lib/dictionary";
import { PLANS, type Tier } from "@/lib/mock-data";

/**
 * Plan prices as staff set them in the admin console (public.plans).
 * Client-safe: the server reads them (./server.ts) and hands them to
 * <PlanPricesProvider>. PLANS keeps the limits; its prices are only the fallback.
 */
export type PlanPrice = { usd: number; khr: number };
export type PlanPrices = Record<Tier, PlanPrice>;

export const DEFAULT_PRICES: PlanPrices = {
  basic: { usd: PLANS.basic.priceUsd, khr: PLANS.basic.priceKhr },
  premium: { usd: PLANS.premium.priceUsd, khr: PLANS.premium.priceKhr },
};

/** Upgrading a live Basic invitation costs the difference (the same sum /api/payments/khqr charges). */
export function upgradePrice(p: PlanPrices): PlanPrice {
  return { usd: Math.max(0, p.premium.usd - p.basic.usd), khr: Math.max(0, p.premium.khr - p.basic.khr) };
}

export function formatPlanPrice(p: PlanPrice, lang: Lang) {
  return formatPrice(p.usd, lang, p.khr);
}
