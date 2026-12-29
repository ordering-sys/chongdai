import { COMPANY, isPlaceholder } from "@/lib/company";
import type { Lang } from "@/lib/dictionary";
import { SITE_URL } from "@/lib/site";
import type { PlanPrices } from "@/modules/plans/prices";
import { homeMetadata } from "./home-metadata";

/**
 * Tells search engines who Chongdai is and what it costs (schema.org). Only facts the page also shows:
 * no ratings or reviews, because we have none to show.
 */
export function HomeJsonLd({ lang, prices }: { lang: Lang; prices: PlanPrices }) {
  const organization = `${SITE_URL}/#organization`;
  const url = lang === "km" ? `${SITE_URL}/` : `${SITE_URL}/en`;
  const sameAs = [COMPANY.telegram, COMPANY.facebook].filter((link) => !isPlaceholder(link));
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": organization,
        name: "Chongdai",
        alternateName: ["ចងដៃ", "Chongdai ចងដៃ"],
        url: `${SITE_URL}/`,
        logo: `${SITE_URL}/logo.png`,
        email: isPlaceholder(COMPANY.email) ? undefined : COMPANY.email,
        address: { "@type": "PostalAddress", addressLocality: COMPANY.cityEn, addressCountry: "KH" },
        sameAs: sameAs.length ? sameAs : undefined,
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        name: "Chongdai",
        alternateName: "ចងដៃ",
        url: `${SITE_URL}/`,
        inLanguage: ["km", "en"],
        publisher: { "@id": organization },
      },
      {
        "@type": "Service",
        name: lang === "km" ? "លិខិតអញ្ជើញ និងធៀបការឌីជីថល" : "Digital wedding and engagement invitations",
        description: homeMetadata(lang).description,
        url,
        areaServed: { "@type": "Country", name: "Cambodia" },
        provider: { "@id": organization },
        offers: (["basic", "premium"] as const).map((tier) => ({
          "@type": "Offer",
          name: tier === "basic" ? "Basic" : "Premium",
          price: prices[tier].usd.toFixed(2),
          priceCurrency: "USD",
          url: `${url}#pricing`,
        })),
      },
    ],
  };
  // "<" is escaped so no text in the data can close the script tag.
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}
