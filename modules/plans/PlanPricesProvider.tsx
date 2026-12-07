"use client";

import { createContext, useContext, useMemo } from "react";
import type { Lang } from "@/lib/dictionary";
import type { Tier } from "@/lib/mock-data";
import { DEFAULT_PRICES, formatPlanPrice, upgradePrice, type PlanPrices } from "./prices";

const Ctx = createContext<PlanPrices>(DEFAULT_PRICES);

export function PlanPricesProvider({ prices, children }: { prices: PlanPrices; children: React.ReactNode }) {
  return <Ctx.Provider value={prices}>{children}</Ctx.Provider>;
}

/** Live plan prices plus formatting helpers: priceOf("basic", lang).both → "$10 · ៤០,០០០ ៛". */
export function usePlanPrices() {
  const prices = useContext(Ctx);
  return useMemo(() => {
    const upgrade = upgradePrice(prices);
    return {
      prices,
      upgrade,
      cheapestTier: (prices.basic.usd <= prices.premium.usd ? "basic" : "premium") as Tier,
      priceOf: (tier: Tier, lang: Lang) => formatPlanPrice(prices[tier], lang),
      upgradeOf: (lang: Lang) => formatPlanPrice(upgrade, lang),
    };
  }, [prices]);
}
