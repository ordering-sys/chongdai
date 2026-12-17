import type { ComponentType, CSSProperties } from "react";
import type { EventType } from "@/lib/event-types";
import type { Invitation, Photo, Template, TemplateLayout } from "@/lib/mock-data";
import type { InvitedGuest } from "@/modules/guest/lib/greeting";

/**
 * Props every invitation layout receives. `guest`: set on a personal link
 * (/i/<slug>/<code>, Premium); the card greets them by name.
 */
export type LayoutProps = { invitation: Invitation; photos: Photo[]; template: Template; url: string; guest?: InvitedGuest };

export type ThumbSize = "sm" | "md" | "lg";

/**
 * How a design's card looks in the template picker and on the landing page.
 * Most designs only add a touch to the shared thumbnail (`shared/TemplateThumb`);
 * a design with its own artwork replaces it with `Custom`.
 */
export type ThumbSpec = {
  /** Extra style on the inner card (a paper texture, a pattern). */
  frameStyle?: CSSProperties;
  /** Drawn inside the card, behind the text (rollers, a second border, a fade). */
  Decoration?: ComponentType<{ accent: string; size: ThumbSize }>;
  /** Hide the kbach corners the large thumbnail adds by default. */
  noKbachCorners?: boolean;
  /** Replaces the shared thumbnail entirely. */
  Custom?: ComponentType<{ template: Template; size: ThumbSize; className?: string; style?: CSSProperties }>;
};

export type DoorSide = "left" | "right";

/**
 * The opening doors (Premium) for a design. Unset fields use the shared doors:
 * flat panels in the template colour that slide apart, each with a ruled line,
 * and a round seal with the couple's initials.
 */
export type DoorsSpec = {
  /** Background of each door panel. */
  panelBg?: (side: DoorSide, theme: Template["theme"]) => string;
  /** Replaces the ruled line drawn on each panel. */
  Panel?: ComponentType<{ side: DoorSide; accent: string }>;
  /** Doors swing open on hinges (3D) instead of sliding apart. */
  hinged?: boolean;
  /** Drawn over the doors, e.g. a canopy; fades away as they open. Must be a client component. */
  Overlay?: ComponentType<{ opening: boolean }>;
  /** Colours of the seal and of the initials on it; `shadow` is its CSS box-shadow. */
  seal?: (theme: Template["theme"]) => { background: string; borderColor: string; ink: string; shadow?: string };
};

/**
 * One invitation design: what the rest of the app needs to know about it.
 * Each design folder's `index.ts` exports one, listed in `registry.ts`.
 * Its page (`Layout.tsx`) is listed separately in `layouts.tsx`, so screens
 * that only show thumbnails don't load every invitation page.
 */
export type DesignManifest = {
  /** Folder name, `theme.layout` in the templates table, and `public/templates/<id>/`. */
  id: TemplateLayout;
  nameEn: string;
  /** Event types this design is made for (templates using it should be one of these). */
  eventTypes: readonly EventType[];
  thumb: ThumbSpec;
  /**
   * The guest page around the design: the RSVP / gift bar, both sheets and the page
   * behind the column. Unset: the app's light look. `navy`: navy and gold.
   */
  chrome?: {
    tone: "light" | "navy";
    /**
     * Colours of the dark (`navy`) look, for a design that isn't navy: the bar and the page
     * behind the column (`bg`), sheet panels and inputs (`panel`), their edges (`line`),
     * quiet text (`muted`), placeholders (`faint`) and a chosen answer (`choice`).
     * Unset ones stay navy. Set as `--chrome-*` CSS variables on the guest page.
     */
    palette?: Partial<Record<"bg" | "panel" | "line" | "muted" | "faint" | "choice", string>>;
    /** Frames the gift KHQR (drawn round an ivory card holding it). */
    GiftQrFrame?: ComponentType;
  };
  /** The opening doors (Premium); the shared doors if unset. */
  doors?: DoorsSpec;
  /** The opening card in previews (pay screen, editor preview); the shared one if unset. */
  CoverCard?: ComponentType<{ invitation: Invitation; className?: string }>;
};
