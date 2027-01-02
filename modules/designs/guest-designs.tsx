"use client";

import dynamic from "next/dynamic";
import type { ComponentType, ReactNode } from "react";
import type { TemplateLayout } from "@/lib/mock-data";

/**
 * Every design for the page guests open, each in a file of its own that is downloaded only when an
 * invitation uses it. Never import a design, `registry.ts` or `layouts.tsx` from a file the guest
 * page uses: that sends all designs to every guest again. Each `import()` must be written out in
 * its own `dynamic()` call, in a client file, or Next can't split it. `satisfies` makes TypeScript
 * fail if a design is missing.
 */
const GUEST_DESIGNS = {
  classic: dynamic(() => import("./classic/guest")),
  "palm-scroll": dynamic(() => import("./palm-scroll/guest")),
  "royal-frame": dynamic(() => import("./royal-frame/guest")),
  "modern-minimal": dynamic(() => import("./modern-minimal/guest")),
  pavilion: dynamic(() => import("./pavilion/guest")),
  "gilded-card": dynamic(() => import("./gilded-card/guest")),
  "photo-story": dynamic(() => import("./photo-story/guest")),
  "sapphire-night": dynamic(() => import("./sapphire-night/guest")),
  "angkor-dusk": dynamic(() => import("./angkor-dusk/guest")),
  "ocean-vows": dynamic(() => import("./ocean-vows/guest")),
  "khmer-heritage": dynamic(() => import("./khmer-heritage/guest")),
  "orchid-mist": dynamic(() => import("./orchid-mist/guest")),
  "parisian-letters": dynamic(() => import("./parisian-letters/guest")),
  "moonlit-garden": dynamic(() => import("./moonlit-garden/guest")),
  "crystal-palace": dynamic(() => import("./crystal-palace/guest")),
  "autumn-serenade": dynamic(() => import("./autumn-serenade/guest")),
  "celestial-love": dynamic(() => import("./celestial-love/guest")),
  "silk-and-stone": dynamic(() => import("./silk-and-stone/guest")),
  "lavender-chateau": dynamic(() => import("./lavender-chateau/guest")),
  "pearl-sonata": dynamic(() => import("./pearl-sonata/guest")),
  "emerald-dynasty": dynamic(() => import("./emerald-dynasty/guest")),
  "scarlet-promise": dynamic(() => import("./scarlet-promise/guest")),
  "golden-harvest": dynamic(() => import("./golden-harvest/guest")),
  "neang-neak": dynamic(() => import("./neang-neak/guest")),
  "khmer-kite": dynamic(() => import("./khmer-kite/guest")),
  "first-snow": dynamic(() => import("./first-snow/guest")),
  "peacock-dance": dynamic(() => import("./peacock-dance/guest")),
  "water-moon": dynamic(() => import("./water-moon/guest")),
  "shadow-theatre": dynamic(() => import("./shadow-theatre/guest")),
  "butterfly-waltz": dynamic(() => import("./butterfly-waltz/guest")),
  "love-express": dynamic(() => import("./love-express/guest")),
  "deco-soiree": dynamic(() => import("./deco-soiree/guest")),
  "birthday-balloon-sky": dynamic(() => import("./birthday-balloon-sky/guest")),
  "golden-lotus": dynamic(() => import("./golden-lotus/guest")),
  "classic-ivory": dynamic(() => import("./classic-ivory/guest")),
  rumduol: dynamic(() => import("./rumduol/guest")),
} satisfies Record<TemplateLayout, ComponentType<{ children: ReactNode }>>;

/** Loads one design and gives it to everything inside (`useGuestDesign`). */
export function WithGuestDesign({ id, children }: { id: TemplateLayout; children: ReactNode }) {
  const Design = GUEST_DESIGNS[id] ?? GUEST_DESIGNS.classic;
  return <Design>{children}</Design>;
}
