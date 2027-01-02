import type { TemplateLayout } from "@/lib/mock-data";
import type { DesignManifest } from "./types";
import { classic } from "./classic";
import { classicIvory } from "./classic-ivory";
import { gildedCard } from "./gilded-card";
import { modernMinimal } from "./modern-minimal";
import { palmScroll } from "./palm-scroll";
import { pavilion } from "./pavilion";
import { photoStory } from "./photo-story";
import { royalFrame } from "./royal-frame";
import { sapphireNight } from "./sapphire-night";
import { angkorDusk } from "./angkor-dusk";
import { oceanVows } from "./ocean-vows";
import { khmerHeritage } from "./khmer-heritage";
import { orchidMist } from "./orchid-mist";
import { parisianLetters } from "./parisian-letters";
import { moonlitGarden } from "./moonlit-garden";
import { autumnSerenade } from "./autumn-serenade";
import { crystalPalace } from "./crystal-palace";
import { celestialLove } from "./celestial-love";
import { lavenderChateau } from "./lavender-chateau";
import { pearlSonata } from "./pearl-sonata";
import { emeraldDynasty } from "./emerald-dynasty";
import { scarletPromise } from "./scarlet-promise";
import { goldenHarvest } from "./golden-harvest";
import { neangNeak } from "./neang-neak";
import { goldenLotus } from "./golden-lotus";
import { khmerKite } from "./khmer-kite";
import { firstSnow } from "./first-snow";
import { peacockDance } from "./peacock-dance";
import { waterMoon } from "./water-moon";
import { shadowTheatre } from "./shadow-theatre";
import { butterflyWaltz } from "./butterfly-waltz";
import { loveExpress } from "./love-express";
import { birthdayBalloonSky } from "./birthday-balloon-sky";
import { decoSoiree } from "./deco-soiree";
import { rumduol } from "./rumduol";
import { silkAndStone } from "./silk-and-stone";

/**
 * Every invitation design, by id (`theme.layout` in the templates table).
 * `satisfies` makes TypeScript fail if a design in TEMPLATE_LAYOUTS is missing here.
 * Each design's page is listed in `layouts.tsx`.
 */
export const DESIGNS = {
  classic,
  "palm-scroll": palmScroll,
  "royal-frame": royalFrame,
  "modern-minimal": modernMinimal,
  pavilion,
  "gilded-card": gildedCard,
  "photo-story": photoStory,
  "sapphire-night": sapphireNight,
  "angkor-dusk": angkorDusk,
  "ocean-vows": oceanVows,
  "khmer-heritage": khmerHeritage,
  "orchid-mist": orchidMist,
  "parisian-letters": parisianLetters,
  "moonlit-garden": moonlitGarden,
  "crystal-palace": crystalPalace,
  "autumn-serenade": autumnSerenade,
  "celestial-love": celestialLove,
  "silk-and-stone": silkAndStone,
  "lavender-chateau": lavenderChateau,
  "pearl-sonata": pearlSonata,
  "emerald-dynasty": emeraldDynasty,
  "scarlet-promise": scarletPromise,
  "golden-harvest": goldenHarvest,
  "neang-neak": neangNeak,
  "khmer-kite": khmerKite,
  "first-snow": firstSnow,
  "peacock-dance": peacockDance,
  "water-moon": waterMoon,
  "shadow-theatre": shadowTheatre,
  "butterfly-waltz": butterflyWaltz,
  "love-express": loveExpress,
  "deco-soiree": decoSoiree,
  "birthday-balloon-sky": birthdayBalloonSky,
  "golden-lotus": goldenLotus,
  "classic-ivory": classicIvory,
  rumduol,
} satisfies Record<TemplateLayout, DesignManifest>;

export function getDesign(id: TemplateLayout): DesignManifest {
  return DESIGNS[id] ?? DESIGNS.classic;
}
