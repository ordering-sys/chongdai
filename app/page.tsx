import type { Metadata, Viewport } from "next";
import { isAssistantOn } from "@/modules/assistant/server/answer";
import { Landing } from "@/modules/landing/components/Landing";
import { getHomeTemplates } from "@/modules/landing/server/home-templates";
import { getPlanPrices } from "@/modules/plans/server";
import { HomeJsonLd } from "@/modules/seo/HomeJsonLd";
import { homeMetadata } from "@/modules/seo/home-metadata";

export const metadata: Metadata = homeMetadata("km");

/** The hero's colour (`--color-hero`), so the phone's status bar joins the page. Landing.tsx follows dark mode. */
export const viewport: Viewport = { themeColor: "#EEF2E1" };

/** The home page. Served in Khmer; search engines find the English one at /en. */
export default async function Home() {
  const [homeTemplates, prices] = await Promise.all([getHomeTemplates(), getPlanPrices()]);
  return (
    <>
      <HomeJsonLd lang="km" prices={prices} />
      <Landing homeTemplates={homeTemplates} aiChat={isAssistantOn()} />
    </>
  );
}
