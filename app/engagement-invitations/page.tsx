import { MarketingPageView } from "@/modules/marketing/server/pages";
import { pageMetadata } from "@/modules/seo/page-metadata";

export const metadata = pageMetadata("km", "engagement");

export default function Page() {
  return <MarketingPageView lang="km" page="engagement" />;
}
