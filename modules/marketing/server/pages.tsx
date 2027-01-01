import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { Lang } from "@/lib/dictionary";
import { EnglishPage } from "@/lib/i18n";
import { assertServer } from "@/lib/supabase/env";
import { marketingContent } from "@/modules/marketing/content";
import { DesignPage } from "@/modules/marketing/components/DesignPage";
import { EngagementPage } from "@/modules/marketing/components/EngagementPage";
import { GiftsPage } from "@/modules/marketing/components/GiftsPage";
import { TemplatesPage } from "@/modules/marketing/components/TemplatesPage";
import { WordingPage } from "@/modules/marketing/components/WordingPage";
import { listDesigns } from "@/modules/marketing/lib/designs";
import { designPath, PAGE_PATHS, type MarketingPage } from "@/modules/marketing/lib/paths";
import { breadcrumbData, designMetadata } from "@/modules/seo/page-metadata";
import { JsonLd } from "@/modules/seo/JsonLd";
import { getPublicTemplateIds } from "./public-templates";

assertServer("modules/marketing/server/pages");

/** The page in its address's language. Khmer addresses follow the visitor's saved choice, like the home page. */
function InLanguage({ lang, path, trail, children }: { lang: Lang; path: string; trail: { name: string; path: string }[]; children: React.ReactNode }) {
  const body = <><JsonLd data={breadcrumbData(lang, [{ name: "Chongdai", path: "/" }, ...trail])} />{children}</>;
  return lang === "en" ? <EnglishPage khmerPath={path}>{body}</EnglishPage> : body;
}

const publicDesigns = async () => listDesigns(await getPublicTemplateIds());

export async function MarketingPageView({ lang, page }: { lang: Lang; page: MarketingPage }) {
  const path = PAGE_PATHS[page];
  const body = {
    templates: async () => <TemplatesPage designs={await publicDesigns()} />,
    engagement: async () => <EngagementPage designs={(await publicDesigns()).filter((d) => d.byEvent.engagement)} />,
    wording: async () => <WordingPage />,
    gifts: async () => <GiftsPage />,
  }[page];
  return <InLanguage lang={lang} path={path} trail={[{ name: marketingContent[lang][page].title, path }]}>{await body()}</InLanguage>;
}

/** Every design's address, for `generateStaticParams`. Hidden ones too: they answer 404 until staff show them. */
export const designParams = () => listDesigns(null).map(({ slug }) => ({ design: slug }));

export async function designPageMetadata(lang: Lang, slug: string): Promise<Metadata> {
  const design = (await publicDesigns()).find((d) => d.slug === slug);
  return design ? designMetadata(lang, design) : { robots: { index: false } };
}

export async function DesignPageView({ lang, slug }: { lang: Lang; slug: string }) {
  const designs = await publicDesigns();
  const at = designs.findIndex((d) => d.slug === slug);
  if (at < 0) notFound();
  const design = designs[at];
  // The next six in the staff's order, going round, so every design is linked from others.
  const similar = [...designs.slice(at + 1), ...designs.slice(0, at)].slice(0, 6);
  const path = designPath(slug);
  const { nameKm, nameEn } = design.template;
  return (
    <InLanguage lang={lang} path={path} trail={[{ name: marketingContent[lang].templates.title, path: PAGE_PATHS.templates }, { name: lang === "km" ? nameKm : nameEn, path }]}>
      {/* A new design starts fresh: the chosen occasion belongs to the last one. */}
      <DesignPage key={slug} design={design} similar={similar} />
    </InLanguage>
  );
}
