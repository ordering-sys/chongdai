import type { Template, TemplateLayout } from "@/lib/mock-data";
import { GildedCardLayout } from "./gilded-card/GildedCardLayout";
import { ClassicLayout } from "./classic/ClassicLayout";
import { ModernMinimalLayout } from "./modern-minimal/ModernMinimalLayout";
import { PalmScrollLayout } from "./palm-scroll/PalmScrollLayout";
import { PhotoStoryLayout } from "./photo-story/PhotoStoryLayout";
import { PavilionLayout } from "./pavilion/PavilionLayout";
import { SapphireNightLayout } from "./sapphire-night/SapphireNightLayout";
import { RoyalFrameLayout } from "./royal-frame/RoyalFrameLayout";
import type { LayoutProps } from "./types";

export type { LayoutProps } from "./types";

/**
 * Every invitation layout's id: `TemplateLayout` in lib/mock-data.ts, stored as
 * theme.layout in the templates table. To add a layout: add its id to
 * TEMPLATE_LAYOUTS, a folder here, a case in `InvitationLayout`, and a migration.
 */
export type LayoutId = TemplateLayout;

/** The layout a template uses. */
export function layoutIdFor(template: Template): LayoutId {
  return template.theme.layout;
}

/** Renders the given layout. A switch, not a lookup table, so React sees static components. */
export function InvitationLayout({ layout, ...props }: LayoutProps & { layout: LayoutId }) {
  switch (layout) {
    case "sapphire-night":
      return <SapphireNightLayout {...props} />;
    case "gilded-card":
      return <GildedCardLayout {...props} />;
    case "photo-story":
      return <PhotoStoryLayout {...props} />;
    case "modern-minimal":
      return <ModernMinimalLayout {...props} />;
    case "palm-scroll":
      return <PalmScrollLayout {...props} />;
    case "royal-frame":
      return <RoyalFrameLayout {...props} />;
    case "pavilion":
      return <PavilionLayout {...props} />;
    case "classic":
      return <ClassicLayout {...props} />;
  }
}
