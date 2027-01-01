import type { MetadataRoute } from "next";
import { LEGAL_UPDATED } from "@/lib/company";
import { SITE_URL } from "@/lib/site";
import { listDesigns } from "@/modules/marketing/lib/designs";
import { designPath, PAGE_PATHS } from "@/modules/marketing/lib/paths";
import { getPublicTemplateIds } from "@/modules/marketing/server/public-templates";
import { HOME_LANGUAGES } from "@/modules/seo/home-metadata";
import { pageLanguages } from "@/modules/seo/page-metadata";

/** One entry for each language of a page, each naming the other. */
function bothLanguages(paths: Record<string, string>): MetadataRoute.Sitemap {
  const languages = Object.fromEntries(Object.entries(paths).map(([lang, path]) => [lang, SITE_URL + path]));
  return [languages.km, languages.en].map((url) => ({ url, alternates: { languages } }));
}

/** Public pages only. Never add guest invitations: they are private. */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const designs = listDesigns(await getPublicTemplateIds()).map((d) => designPath(d.slug));
  return [
    ...bothLanguages(HOME_LANGUAGES),
    ...[...Object.values(PAGE_PATHS), ...designs].flatMap((path) => bothLanguages(pageLanguages(path))),
    { url: `${SITE_URL}/privacy`, lastModified: LEGAL_UPDATED },
    { url: `${SITE_URL}/terms`, lastModified: LEGAL_UPDATED },
  ];
}
