import type { Lang } from "@/lib/dictionary";

/** The public pages beside the home page. Each has a Khmer address (below) and an English one under /en. */
export const PAGE_PATHS = {
  templates: "/templates",
  engagement: "/engagement-invitations",
  wording: "/guides/khmer-wedding-invitation-wording",
  gifts: "/khqr-wedding-gifts",
} as const;

export type MarketingPage = keyof typeof PAGE_PATHS;

export const designPath = (slug: string) => `${PAGE_PATHS.templates}/${slug}`;

/** A Khmer address in the given language: "/templates" → "/en/templates". */
export const localPath = (lang: Lang, path: string) => (lang === "km" ? path : path === "/" ? "/en" : `/en${path}`);
