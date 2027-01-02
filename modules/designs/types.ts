import type { ComponentType, CSSProperties } from "react";
import type { Lang } from "@/lib/dictionary";
import type { EventType } from "@/lib/event-types";
import type { Invitation, Photo, Template, TemplateLayout } from "@/lib/mock-data";
import type { InvitedGuest } from "@/modules/guest/lib/greeting";

/**
 * Props every invitation layout receives. `guest`: set on a personal link
 * (/i/<slug>/<code>, Premium); the card greets them by name.
 */
export type LayoutProps = { invitation: Invitation; photos: Photo[]; template: Template; url: string; guest?: InvitedGuest };

/** `bride` is "" for an event about one name (a birthday); `groom` is that name. */
export type ThumbText = { lang: Lang; heading: string; groom: string; bride: string; date: string };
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
  Decoration?: ComponentType<{ accent: string; size: ThumbSize; lang: Lang }>;
  /** Hide the kbach corners the large thumbnail adds by default. */
  noKbachCorners?: boolean;
  /** Replaces the shared thumbnail entirely. */
  Custom?: ComponentType<{ template: Template; text: ThumbText; size: ThumbSize; className?: string; style?: CSSProperties }>;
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
  /** Replaces the ruled line drawn on each panel. `opening` turns true on tap, as the doors start to move. */
  Panel?: ComponentType<{ side: DoorSide; accent: string; opening: boolean }>;
  /** Doors swing open on hinges (3D) instead of sliding apart. */
  hinged?: boolean;
  /** Seconds from tap to first movement, end of swing and end of reveal. */
  opening?: { start: number; end: number; total: number; sound?: () => () => void };
  /** Drawn over the doors, e.g. a canopy; fades away as they open. Must be a client component. */
  Overlay?: ComponentType<{ opening: boolean }>;
  /**
   * Replaces the shared middle of the doors (heading, seal, names, "tap to open"). Must be a
   * client component; it should fade out when `opening` turns true.
   */
  Content?: ComponentType<{ invitation: Invitation; template: Template; guest?: InvitedGuest; opening: boolean }>;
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
    /**
     * The guest page's bottom bar, drawn in place of the shared RSVP / gift buttons
     * (e.g. a menu that also jumps to the design's parts). It sits in the shell's
     * fixed, sliding bar and draws its own background. `onGift` is unset when the
     * invitation has no gift KHQR.
     */
    Bar?: ComponentType<GuestBarProps>;
    /**
     * The scene around the invitation's column on wide screens (tablets and computers),
     * drawn fixed behind it. Unset: the template's paper colour. Phones never see it.
     */
    Backdrop?: ComponentType;
    /** Colour of the hairline round the invitation's column on wide screens. Unset: the app's grey line. */
    outline?: string;
    /** The music button's icon, drawn in the design's own hand (playing, or off). Unset: the app's bars and speaker. */
    MusicIcon?: ComponentType<{ playing: boolean }>;
    /**
     * The RSVP and gift sheets in the design's own look: the panel carries
     * `data-design="<id>"` for the design's stylesheet to restyle, `Decor` is drawn
     * inside the panel behind the content, and `CloseIcon` replaces the close cross.
     * `Thanks` is drawn in place of the small flower when a reply has been taken.
     * `copyQr` adds "Copy image" beside "Save image" in the gift sheet, and puts its words and
     * buttons in one box (`data-gift-details`) that the stylesheet can place beside the QR.
     */
    sheet?: { Decor?: ComponentType; CloseIcon?: ComponentType; Thanks?: ComponentType; copyQr?: boolean };
    /** Keep the language and music buttons on screen while the guest scrolls down (by default they step aside). */
    pinnedControls?: boolean;
  };
  /** The opening doors (Premium); the shared doors if unset. */
  doors?: DoorsSpec;
  /**
   * How the guest page's smooth scroll feels (Lenis, wheel and trackpad): `lerp` is how much of
   * the way it moves each frame (lower glides longer; the app's default is 0.085), `wheelMultiplier`
   * scales each wheel step (default 0.9). Unset: the app's feel. `native: true` leaves scrolling to
   * the browser: no Lenis at all, and the other two are ignored.
   */
  scroll?: { lerp?: number; wheelMultiplier?: number; native?: boolean };
  /**
   * The Basic plan's still "tap to open" cover in this design's own artwork. `Frame` replaces
   * the plain rounded border; `Content` replaces the words in the middle (heading, names, "tap to open").
   * Must stay still (no motion): the animated opening is Premium. Unset: the plain cover.
   */
  plainCover?: {
    Frame?: ComponentType<{ accent: string }>;
    Content?: ComponentType<{ invitation: Invitation; template: Template; guest?: InvitedGuest }>;
  };
  /** The opening card in previews (pay screen, editor preview); the shared one if unset. `photos`: for a cover that shows the portrait. */
  CoverCard?: ComponentType<{ invitation: Invitation; photos?: Photo[]; className?: string }>;
};

/** What the shell passes a design's own bottom bar (`chrome.Bar`). */
export type GuestBarProps = {
  invitation: Invitation;
  onRsvp: () => void;
  onGift?: () => void;
};
