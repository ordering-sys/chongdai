import { MarketingPageView } from "@/modules/marketing/server/pages";
import { pageMetadata } from "@/modules/seo/page-metadata";

export const metadata = pageMetadata("en", "wording");

export default function Page() {
  return <MarketingPageView lang="en" page="wording" />;
}
