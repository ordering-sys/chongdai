import type { Metadata } from "next";
import type { Lang } from "@/lib/dictionary";
import { eventType } from "@/lib/event-types";
import { SITE_URL } from "@/lib/site";
import { designCopy } from "@/modules/marketing/design-copy";
import type { Design } from "@/modules/marketing/lib/designs";
import { designPath, localPath, PAGE_PATHS, type MarketingPage } from "@/modules/marketing/lib/paths";

/** What Google shows for each page. Keep titles under about 60 characters and descriptions under 160. */
const COPY: Record<MarketingPage, Record<Lang, { title: string; description: string }>> = {
  templates: {
    km: { title: "គំរូធៀបការឌីជីថល ខ្មែរ-អង់គ្លេស | Chongdai ចងដៃ", description: "មើលគំរូធៀបការ និងធៀបភ្ជាប់ពាក្យឌីជីថល ជាភាសាខ្មែរ និងអង់គ្លេស។ មើលជាមុនឥតគិតថ្លៃ បង់តែម្ដងពេលផ្សព្វផ្សាយ។" },
    en: { title: "Khmer Wedding Invitation Templates | Chongdai", description: "Browse digital wedding and engagement invitation designs in Khmer and English. Preview any design free and pay once when you publish." },
  },
  engagement: {
    km: { title: "ធៀបភ្ជាប់ពាក្យតាមអនឡាញ | Chongdai ចងដៃ", description: "បង្កើតធៀបភ្ជាប់ពាក្យជាភាសាខ្មែរ និងអង់គ្លេសក្នុង ១០ នាទី។ ផ្ញើតាម Telegram ឬ Messenger ហើយមើលថាអ្នកណានឹងមក។" },
    en: { title: "Khmer Engagement Invitations Online | Chongdai", description: "Make a Khmer and English engagement invitation in 10 minutes. Send it on Telegram or Messenger and see who is coming. Free to preview." },
  },
  wording: {
    km: { title: "ពាក្យក្នុងធៀបការ ខ្មែរ និងអង់គ្លេស | Chongdai ចងដៃ", description: "ចម្លងពាក្យអញ្ជើញផ្លូវការ ងារភ្ញៀវ ឈ្មោះឪពុកម្ដាយ និងឈ្មោះពិធី សម្រាប់ធៀបការ ជាភាសាខ្មែរ និងអង់គ្លេស។" },
    en: { title: "Khmer Wedding Invitation Wording (With English)", description: "Copy the formal Khmer invitation sentence, guest titles, parents’ names and program wording, each with its English translation." },
  },
  gifts: {
    km: { title: "ចំណងដៃតាម KHQR សម្រាប់មង្គលការ | Chongdai ចងដៃ", description: "ដាក់ KHQR ផ្ទាល់ខ្លួនក្នុងធៀបការ។ ភ្ញៀវស្កេនដោយ ABA, ACLEDA ឬ Wing ហើយប្រាក់ចូលគណនីអ្នកផ្ទាល់។" },
    en: { title: "KHQR Wedding Gifts in Cambodia | Chongdai", description: "Add your own KHQR code to your wedding invitation. Guests scan with ABA, ACLEDA or Wing and the money goes straight to your account." },
  },
};

/** The Khmer and English addresses of a page, each named to search engines as the other's translation. */
export const pageLanguages = (path: string) => ({ km: path, en: localPath("en", path), "x-default": path });

function metadataFor(lang: Lang, path: string, { title, description }: { title: string; description: string }): Metadata {
  const url = localPath(lang, path);
  // A page's own Open Graph data replaces the root's, picture included, so it is named again here.
  const images = [{ url: lang === "km" ? "/opengraph-image.jpg" : "/en/opengraph-image.jpg", width: 1200, height: 630 }];
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url, languages: pageLanguages(path) },
    openGraph: {
      title, description, url, images, type: "website", siteName: "Chongdai ចងដៃ",
      locale: lang === "km" ? "km_KH" : "en_US", alternateLocale: lang === "km" ? "en_US" : "km_KH",
    },
    twitter: { card: "summary_large_image", title, description, images },
  };
}

export const pageMetadata = (lang: Lang, page: MarketingPage) => metadataFor(lang, PAGE_PATHS[page], COPY[page][lang]);

export function designMetadata(lang: Lang, { slug, template, byEvent }: Design): Metadata {
  const title = lang === "km"
    ? `${byEvent.wedding ? "ធៀបការ" : byEvent.engagement ? "ធៀបភ្ជាប់ពាក្យ" : `ធៀប${eventType(template.eventType).km}`} ${template.nameKm} | Chongdai ចងដៃ`
    : `${template.nameEn} ${eventType(byEvent.wedding ? "wedding" : template.eventType).en} Invitation | Chongdai`;
  return metadataFor(lang, designPath(slug), { title, description: designCopy[template.id]?.[lang] ?? COPY.templates[lang].description });
}

/** Where a page sits on the site, for search results (schema.org BreadcrumbList). `trail`: names and Khmer addresses. */
export function breadcrumbData(lang: Lang, trail: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map(({ name, path }, i) => ({ "@type": "ListItem", position: i + 1, name, item: SITE_URL + localPath(lang, path) })),
  };
}
