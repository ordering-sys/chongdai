import type { MetadataRoute } from "next";
import { LEGAL_UPDATED } from "@/lib/company";
import { SITE_URL } from "@/lib/site";
import { HOME_LANGUAGES } from "@/modules/seo/home-metadata";

/** Public pages only. Never add guest invitations: they are private. */
export default function sitemap(): MetadataRoute.Sitemap {
  const languages = Object.fromEntries(Object.entries(HOME_LANGUAGES).map(([lang, path]) => [lang, SITE_URL + path]));
  return [
    { url: `${SITE_URL}/`, alternates: { languages } },
    { url: `${SITE_URL}/en`, alternates: { languages } },
    { url: `${SITE_URL}/privacy`, lastModified: LEGAL_UPDATED },
    { url: `${SITE_URL}/terms`, lastModified: LEGAL_UPDATED },
  ];
}
