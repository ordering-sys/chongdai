import type { Metadata } from "next";
import type { Lang } from "@/lib/dictionary";

/** What Google shows for each language's home page. Keep titles under about 60 characters and descriptions under 160. */
const COPY: Record<Lang, { title: string; description: string; path: string; locale: string }> = {
  km: {
    title: "ធៀបការឌីជីថល ខ្មែរ-អង់គ្លេស | Chongdai ចងដៃ",
    description:
      "បង្កើតធៀបការ និងលិខិតអញ្ជើញភ្ជាប់ពាក្យតាមអនឡាញក្នុង ១០ នាទី។ ផ្ញើតាម Telegram និង Messenger មើលថាអ្នកណានឹងមក និងទទួលចំណងដៃតាម KHQR។",
    path: "/",
    locale: "km_KH",
  },
  en: {
    title: "Khmer Digital Wedding Invitations | Chongdai ចងដៃ",
    description:
      "Make a Khmer and English wedding or engagement invitation online in 10 minutes. Share one link on Telegram or Messenger and collect RSVPs.",
    path: "/en",
    locale: "en_US",
  },
};

/** The Khmer and English home pages, each named to search engines as the other's translation. */
export const HOME_LANGUAGES = { km: "/", en: "/en", "x-default": "/" };

export function homeMetadata(lang: Lang): Metadata {
  const { title, description, path, locale } = COPY[lang];
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path, languages: HOME_LANGUAGES },
    // The picture is opengraph-image.jpg beside each page.
    openGraph: { title, description, url: path, type: "website", siteName: "Chongdai ចងដៃ", locale, alternateLocale: lang === "km" ? "en_US" : "km_KH" },
    twitter: { card: "summary_large_image", title, description },
  };
}
