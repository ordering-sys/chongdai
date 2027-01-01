import type { CSSProperties } from "react";

/** Deco Soirée's artwork (public/templates/deco-soiree/, sources in ./README.md) and small helpers. */

const DIR = "/templates/deco-soiree";

export const ART = {
  leaf: { left: `${DIR}/leaf-l.webp`, right: `${DIR}/leaf-r.webp` },
  lintel: `${DIR}/lintel.webp`,
  needle: `${DIR}/needle.webp`,
  callRing: `${DIR}/call-ring.webp`,
  callKey: `${DIR}/call-key.webp`,
  arch: `${DIR}/arch.webp`,
  /** Each calla already stands in its black vase. */
  calla: `${DIR}/calla.webp`,
  /** Another flower, from behind: the two in the arch are never one picture twice. */
  callaBack: `${DIR}/calla-back.webp`,
  callaLying: `${DIR}/calla-lying.webp`,
  /** The ballroom in layers (./Ascent.tsx). */
  hall: `${DIR}/hall.webp`,
  lamp: `${DIR}/lamp.webp`,
  rail: `${DIR}/rail.webp`,
  ceiling: `${DIR}/ceiling.webp`,
  rings: [`${DIR}/ring0.webp`, `${DIR}/ring1.webp`, `${DIR}/ring2.webp`],
  floor: `${DIR}/floor.webp`,
  crown: `${DIR}/crown.webp`,
  dance: `${DIR}/dance.webp`,
  pairs: [`${DIR}/pair0.webp`, `${DIR}/pair1.webp`, `${DIR}/pair2.webp`],
  /** The finished overhead scene as one small picture, for the card. */
  card: `${DIR}/card.webp`,
  projector: `${DIR}/projector.webp`,
  camera: `${DIR}/camera.webp`,
  city: `${DIR}/city.webp`,
  ledge: `${DIR}/ledge.webp`,
  arm: `${DIR}/arm.webp`,
  around: `${DIR}/around.webp`,
} as const;

/** The template's own colours as CSS variables, so a change to its saved theme repaints the page. */
export const themeVars = (t: { bg: string; fg: string; accent: string; ctaFg: string }) => ({ "--ds-ground": t.bg, "--ds-ivory": t.fg, "--ds-champagne": t.accent, "--ds-ink": t.ctaFg }) as CSSProperties;

/** Near-black for names and headings on ivory paper, where the theme's own pale colours can't be read. */
export const INK = "#1C1B1D";

/**
 * Font size for names: `size`, made smaller only when the longest word of `text` would not fit
 * across `room` (a CSS width), and never under `floor` px, where the word wraps instead. `em` is
 * the face's average width for one character.
 */
export function fitWord(size: string, text: string, room: string, floor: number, em: number) {
  const longest = Math.max(1, ...text.split(/\s+/).map((w) => w.length));
  return `max(${floor}px, min(${size}, calc((${room}) / ${(longest * em).toFixed(2)})))`;
}
