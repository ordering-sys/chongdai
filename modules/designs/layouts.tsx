import type { ComponentType } from "react";
import type { TemplateLayout } from "@/lib/mock-data";
import type { LayoutProps } from "./types";
import { ClassicLayout } from "./classic/Layout";
import { ClassicIvoryLayout } from "./classic-ivory/Layout";
import { PalmScrollLayout } from "./palm-scroll/Layout";
import { RoyalFrameLayout } from "./royal-frame/Layout";
import { ModernMinimalLayout } from "./modern-minimal/Layout";
import { PavilionLayout } from "./pavilion/Layout";
import { GildedCardLayout } from "./gilded-card/Layout";
import { PhotoStoryLayout } from "./photo-story/Layout";
import { SapphireNightLayout } from "./sapphire-night/Layout";
import { AngkorDuskLayout } from "./angkor-dusk/Layout";
import { OceanVowsLayout } from "./ocean-vows/Layout";
import { KhmerHeritageLayout } from "./khmer-heritage/Layout";
import { OrchidMistLayout } from "./orchid-mist/Layout";
import { ParisianLettersLayout } from "./parisian-letters/Layout";
import { MoonlitGardenLayout } from "./moonlit-garden/Layout";
import { AutumnSerenadeLayout } from "./autumn-serenade/Layout";
import { CrystalPalaceLayout } from "./crystal-palace/Layout";
import { CelestialLoveLayout } from "./celestial-love/Layout";
import { LavenderChateauLayout } from "./lavender-chateau/Layout";
import { PearlSonataLayout } from "./pearl-sonata/Layout";
import { EmeraldDynastyLayout } from "./emerald-dynasty/Layout";
import { ScarletPromiseLayout } from "./scarlet-promise/Layout";
import { GoldenHarvestLayout } from "./golden-harvest/Layout";
import { NeangNeakLayout } from "./neang-neak/Layout";
import { GoldenLotusLayout } from "./golden-lotus/Layout";
import { KhmerKiteLayout } from "./khmer-kite/Layout";
import { FirstSnowLayout } from "./first-snow/Layout";
import { PeacockDanceLayout } from "./peacock-dance/Layout";
import { WaterMoonLayout } from "./water-moon/Layout";
import { ShadowTheatreLayout } from "./shadow-theatre/Layout";
import { ButterflyWaltzLayout } from "./butterfly-waltz/Layout";
import { LoveExpressLayout } from "./love-express/Layout";
import { BalloonSkyLayout } from "./birthday-balloon-sky/Layout";
import { DecoSoireeLayout } from "./deco-soiree/Layout";
import { RumduolLayout } from "./rumduol/Layout";
import { SilkAndStoneLayout } from "./silk-and-stone/Layout";

/**
 * Every design's invitation page, by id. Kept apart from `registry.ts` so screens
 * that only show thumbnails don't load every page. `satisfies` makes TypeScript
 * fail if a design is missing.
 */
const LAYOUTS = {
  classic: ClassicLayout,
  "palm-scroll": PalmScrollLayout,
  "royal-frame": RoyalFrameLayout,
  "modern-minimal": ModernMinimalLayout,
  pavilion: PavilionLayout,
  "gilded-card": GildedCardLayout,
  "photo-story": PhotoStoryLayout,
  "sapphire-night": SapphireNightLayout,
  "angkor-dusk": AngkorDuskLayout,
  "ocean-vows": OceanVowsLayout,
  "khmer-heritage": KhmerHeritageLayout,
  "orchid-mist": OrchidMistLayout,
  "parisian-letters": ParisianLettersLayout,
  "moonlit-garden": MoonlitGardenLayout,
  "crystal-palace": CrystalPalaceLayout,
  "autumn-serenade": AutumnSerenadeLayout,
  "celestial-love": CelestialLoveLayout,
  "silk-and-stone": SilkAndStoneLayout,
  "lavender-chateau": LavenderChateauLayout,
  "pearl-sonata": PearlSonataLayout,
  "emerald-dynasty": EmeraldDynastyLayout,
  "scarlet-promise": ScarletPromiseLayout,
  "golden-harvest": GoldenHarvestLayout,
  "neang-neak": NeangNeakLayout,
  "khmer-kite": KhmerKiteLayout,
  "first-snow": FirstSnowLayout,
  "peacock-dance": PeacockDanceLayout,
  "water-moon": WaterMoonLayout,
  "shadow-theatre": ShadowTheatreLayout,
  "butterfly-waltz": ButterflyWaltzLayout,
  "love-express": LoveExpressLayout,
  "deco-soiree": DecoSoireeLayout,
  "birthday-balloon-sky": BalloonSkyLayout,
  "golden-lotus": GoldenLotusLayout,
  "classic-ivory": ClassicIvoryLayout,
  rumduol: RumduolLayout,
} satisfies Record<TemplateLayout, ComponentType<LayoutProps>>;

/** Renders the template's design, in the invitation palette rather than the app's. */
export function InvitationLayout(props: LayoutProps) {
  const Layout = LAYOUTS[props.template.theme.layout] ?? LAYOUTS.classic;
  return <div className="invitation-theme contents"><Layout {...props} /></div>;
}
