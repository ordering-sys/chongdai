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
  Custom?: ComponentType<{ size: ThumbSize; className?: string; style?: CSSProperties }>;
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
    /** Frames the gift KHQR (drawn round an ivory card holding it). */
    GiftQrFrame?: ComponentType;
  };
  /** The opening card in previews (pay screen, editor preview); the shared one if unset. */
  CoverCard?: ComponentType<{ invitation: Invitation; className?: string }>;
};
