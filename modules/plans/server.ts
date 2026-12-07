import { cacheLife, cacheTag } from "next/cache";
import { assertServer } from "@/lib/supabase/env";
import { getSupabasePublicServerClient } from "@/lib/supabase/server";
import { DEFAULT_PRICES, type PlanPrices } from "./prices";

assertServer("modules/plans/server");

/** Tag dropped by POST /api/admin/revalidate when staff save a plan. */
export const PLANS_TAG = "plans";

/** Current plan prices from public.plans. Cached for hours; the admin console expires it on save. */
export async function getPlanPrices(): Promise<PlanPrices> {
  "use cache";
  cacheTag(PLANS_TAG);
  cacheLife("hours");
  const { data, error } = await getSupabasePublicServerClient().from("plans").select("tier, price_usd_cents, price_khr");
  if (error || !data) return DEFAULT_PRICES;
  const out: PlanPrices = { ...DEFAULT_PRICES };
  for (const r of data) {
    if (r.tier === "basic" || r.tier === "premium") out[r.tier] = { usd: r.price_usd_cents / 100, khr: r.price_khr };
  }
  return out;
}
