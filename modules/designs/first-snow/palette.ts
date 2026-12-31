import type { CSSProperties } from "react";

/** First Snow's artwork (public/templates/first-snow/, sources in ./README.md) and small helpers. */

const DIR = "/templates/first-snow";

export const ART = {
  /** The cabin in the forest: late afternoon and blue hour, the same view, for upright and wide screens. */
  day: { tall: `${DIR}/day-tall.webp`, wide: `${DIR}/day-wide.webp` },
  dusk: { tall: `${DIR}/dusk-tall.webp`, wide: `${DIR}/dusk-wide.webp` },
  leafWide: `${DIR}/leaf-wide.webp`,
  leafSlim: `${DIR}/leaf-slim.webp`,
  plate: `${DIR}/plate.webp`,
  latch: `${DIR}/latch.webp`,
  hinge: `${DIR}/hinge.webp`,
  sill: `${DIR}/sill.webp`,
  cap: `${DIR}/cap.webp`,
  bough: `${DIR}/bough.webp`,
  bird: `${DIR}/bird.webp`,
  doe: `${DIR}/doe.webp`,
  doeSmall: `${DIR}/doe-small.webp`,
  amaryllis: `${DIR}/amaryllis.webp`,
  bloom: `${DIR}/bloom.webp`,
  bud: `${DIR}/bud.webp`,
  globe: `${DIR}/globe.webp`,
  mailbox: `${DIR}/mailbox.webp`,
  mailDoor: `${DIR}/mailbox-door.webp`,
  mailFlag: `${DIR}/mailbox-flag.webp`,
  box: `${DIR}/present-box.webp`,
  lid: `${DIR}/present-lid.webp`,
  bow: `${DIR}/present-bow.webp`,
} as const;

/** One window of real frost: `map` holds the ice and the moment each spot melts (frost.ts), `still` is the same ice as a plain picture. */
export type Specimen = "a" | "b" | "c" | "d" | "e" | "w";
export const frostMap = (s: Specimen) => `${DIR}/frost-${s}.webp`;
export const frostStill = (s: Specimen) => `${DIR}/still-${s}.webp`;
/** The panes' ice, in turn. */
export const PANES: Specimen[] = ["c", "d", "a", "b", "e"];

/** The template's own colours as CSS variables, so a change to its saved theme repaints the page. */
export const themeVars = (t: { bg: string; fg: string; accent: string; ctaFg: string }) => ({ "--fs-snow": t.bg, "--fs-pine": t.fg, "--fs-berry": t.accent, "--fs-cta": t.ctaFg }) as CSSProperties;

/**
 * Font size for names: `size`, made smaller only when the longest word of `text` would not fit
 * across `room` (a CSS width), and never under `floor` px, where the word wraps instead. `em` is
 * the face's average width for one character.
 */
export function fitWord(size: string, text: string, room: string, floor: number, em: number) {
  const longest = Math.max(1, ...text.split(/\s+/).map((w) => w.length));
  return `max(${floor}px, min(${size}, calc((${room}) / ${(longest * em).toFixed(2)})))`;
}
