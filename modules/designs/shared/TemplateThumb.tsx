"use client";

import dynamic from "next/dynamic";
import { Suspense, type ComponentType } from "react";
import { cn } from "@/lib/cn";
import type { TemplateLayout } from "@/lib/mock-data";
import { thumbCard, type ThumbProps } from "./ThumbCard";

/**
 * Every design's card artwork, each downloaded only where that card is shown. Write each `import()`
 * out in its own `dynamic()` call, or Next can't split it. `satisfies` makes TypeScript fail if a design is missing.
 */
const THUMBS = {
  classic: dynamic(() => import("../classic/Thumb").then((m) => thumbCard(m.classicThumb))),
  "palm-scroll": dynamic(() => import("../palm-scroll/Thumb").then((m) => thumbCard(m.palmScrollThumb))),
  "royal-frame": dynamic(() => import("../royal-frame/Thumb").then((m) => thumbCard(m.royalFrameThumb))),
  "modern-minimal": dynamic(() => import("../modern-minimal/Thumb").then((m) => thumbCard(m.modernMinimalThumb))),
  pavilion: dynamic(() => import("../pavilion/Thumb").then((m) => thumbCard(m.pavilionThumb))),
  "gilded-card": dynamic(() => import("../gilded-card/Thumb").then((m) => thumbCard(m.gildedCardThumb))),
  "photo-story": dynamic(() => import("../photo-story/Thumb").then((m) => thumbCard(m.photoStoryThumb))),
  "sapphire-night": dynamic(() => import("../sapphire-night/Thumb").then((m) => thumbCard(m.sapphireNightThumb))),
  "angkor-dusk": dynamic(() => import("../angkor-dusk/Thumb").then((m) => thumbCard(m.angkorDuskThumb))),
  "ocean-vows": dynamic(() => import("../ocean-vows/Thumb").then((m) => thumbCard(m.oceanVowsThumb))),
  "khmer-heritage": dynamic(() => import("../khmer-heritage/Thumb").then((m) => thumbCard(m.khmerHeritageThumb))),
  "orchid-mist": dynamic(() => import("../orchid-mist/Thumb").then((m) => thumbCard(m.orchidMistThumb))),
  "parisian-letters": dynamic(() => import("../parisian-letters/Thumb").then((m) => thumbCard(m.parisianLettersThumb))),
  "moonlit-garden": dynamic(() => import("../moonlit-garden/Thumb").then((m) => thumbCard(m.moonlitGardenThumb))),
  "crystal-palace": dynamic(() => import("../crystal-palace/Thumb").then((m) => thumbCard(m.crystalPalaceThumb))),
  "autumn-serenade": dynamic(() => import("../autumn-serenade/Thumb").then((m) => thumbCard(m.autumnSerenadeThumb))),
  "celestial-love": dynamic(() => import("../celestial-love/Thumb").then((m) => thumbCard(m.celestialLoveThumb))),
  "silk-and-stone": dynamic(() => import("../silk-and-stone/Thumb").then((m) => thumbCard(m.silkAndStoneThumb))),
  "lavender-chateau": dynamic(() => import("../lavender-chateau/Thumb").then((m) => thumbCard(m.lavenderChateauThumb))),
  "pearl-sonata": dynamic(() => import("../pearl-sonata/Thumb").then((m) => thumbCard(m.pearlSonataThumb))),
  "emerald-dynasty": dynamic(() => import("../emerald-dynasty/Thumb").then((m) => thumbCard(m.emeraldDynastyThumb))),
  "scarlet-promise": dynamic(() => import("../scarlet-promise/Thumb").then((m) => thumbCard(m.scarletPromiseThumb))),
  "golden-harvest": dynamic(() => import("../golden-harvest/Thumb").then((m) => thumbCard(m.goldenHarvestThumb))),
  "neang-neak": dynamic(() => import("../neang-neak/Thumb").then((m) => thumbCard(m.neangNeakThumb))),
  "khmer-kite": dynamic(() => import("../khmer-kite/Thumb").then((m) => thumbCard(m.khmerKiteThumb))),
  "first-snow": dynamic(() => import("../first-snow/Thumb").then((m) => thumbCard(m.firstSnowThumb))),
  "peacock-dance": dynamic(() => import("../peacock-dance/Thumb").then((m) => thumbCard(m.peacockDanceThumb))),
  "water-moon": dynamic(() => import("../water-moon/Thumb").then((m) => thumbCard(m.waterMoonThumb))),
  "shadow-theatre": dynamic(() => import("../shadow-theatre/Thumb").then((m) => thumbCard(m.shadowTheatreThumb))),
  "butterfly-waltz": dynamic(() => import("../butterfly-waltz/Thumb").then((m) => thumbCard(m.butterflyWaltzThumb))),
  "love-express": dynamic(() => import("../love-express/Thumb").then((m) => thumbCard(m.loveExpressThumb))),
  "deco-soiree": dynamic(() => import("../deco-soiree/Thumb").then((m) => thumbCard(m.decoSoireeThumb))),
  "birthday-balloon-sky": dynamic(() => import("../birthday-balloon-sky/Thumb").then((m) => thumbCard(m.balloonSkyThumb))),
  "golden-lotus": dynamic(() => import("../golden-lotus/Thumb").then((m) => thumbCard(m.goldenLotusThumb))),
  "classic-ivory": dynamic(() => import("../classic-ivory/Thumb").then((m) => thumbCard(m.classicIvoryThumb))),
  rumduol: dynamic(() => import("../rumduol/Thumb").then((m) => thumbCard(m.rumduolThumb))),
} satisfies Record<TemplateLayout, ComponentType<ThumbProps>>;

/** The small invitation artwork used on template cards; the template's paper colour while it loads. */
export function TemplateThumb(props: ThumbProps) {
  const { template, className, style } = props;
  const Thumb = THUMBS[template.theme.layout] ?? THUMBS.classic;
  return (
    <Suspense fallback={<div aria-hidden className={cn("rounded-lg", className)} style={{ background: template.theme.bg, ...style }} />}>
      <Thumb {...props} />
    </Suspense>
  );
}
