import type { Metadata, Viewport } from "next";
import { EnglishPage } from "@/lib/i18n";
import { isAssistantOn } from "@/modules/assistant/server/answer";
import { Landing } from "@/modules/landing/components/Landing";
import { getHomeTemplates } from "@/modules/landing/server/home-templates";
import { getPlanPrices } from "@/modules/plans/server";
import { HomeJsonLd } from "@/modules/seo/HomeJsonLd";
import { homeMetadata } from "@/modules/seo/home-metadata";

export const metadata: Metadata = homeMetadata("en");
export const viewport: Viewport = { themeColor: "#EEF2E1" };

/**
 * The home page in English from the server. At "/", English appears only after a visitor picks it in the
 * browser, so search engines would never see it.
 */
export default async function EnglishHome() {
  const [homeTemplates, prices] = await Promise.all([getHomeTemplates(), getPlanPrices()]);
  return (
    <EnglishPage>
      <HomeJsonLd lang="en" prices={prices} />
      <Landing homeTemplates={homeTemplates} aiChat={isAssistantOn()} />
    </EnglishPage>
  );
}
