import type { CSSProperties } from "react";

/** Love Express's artwork (public/templates/love-express/, sources in ./README.md) and small helpers. */

const DIR = "/templates/love-express";

export const ART = {
  door: { left: `${DIR}/door-l.webp`, right: `${DIR}/door-r.webp` },
  /** The morning through the doors' glass. */
  glass: `${DIR}/glass.webp`,
  clip: `${DIR}/clip.webp`,
  watch: `${DIR}/watch.webp`,
  hour: `${DIR}/hand-h.webp`,
  minute: `${DIR}/hand-m.webp`,
  /** The conductor's hand with the punch open, closing and shut, and the jaw that lies behind the ticket. */
  punch: { open: `${DIR}/punch-open.webp`, half: `${DIR}/punch-half.webp`, shut: `${DIR}/punch-shut.webp`, back: `${DIR}/punch-back.webp`, backShut: `${DIR}/punch-back-shut.webp` },
  rings: `${DIR}/rings.webp`,
  lily: `${DIR}/lily.webp`,
  vase: `${DIR}/vase.webp`,
  pressed: `${DIR}/pressed.webp`,
  lamp: `${DIR}/lamp.webp`,
  seat: `${DIR}/seat.webp`,
  /** The views outside: real photographs cut into layers (./Journey.tsx). */
  morning: `${DIR}/morning.webp`,
  field: `${DIR}/field.webp`,
  fields: `${DIR}/fields.webp`,
  valley: `${DIR}/valley.webp`,
  trees: `${DIR}/trees.webp`,
  bridge: `${DIR}/bridge.webp`,
  train: `${DIR}/train.webp`,
  steam: `${DIR}/steam.webp`,
  dusk: `${DIR}/dusk.webp`,
  night: `${DIR}/night.webp`,
  trainNight: `${DIR}/train-night.webp`,
  /** The bridge scene as one small picture, for the card. */
  card: `${DIR}/card.webp`,
  around: `${DIR}/around.webp`,
} as const;

/** The template's own colours as CSS variables, so a change to its saved theme repaints the page. */
export const themeVars = (t: { bg: string; fg: string; accent: string; ctaFg: string }) => ({ "--lx-cream": t.bg, "--lx-ink": t.fg, "--lx-wood": t.accent, "--lx-cta": t.ctaFg }) as CSSProperties;

/**
 * Font size for names: `size`, made smaller only when the longest word of `text` would not fit
 * across `room` (a CSS width), and never under `floor` px, where the word wraps instead. `em` is
 * the face's average width for one character.
 */
export function fitWord(size: string, text: string, room: string, floor: number, em: number) {
  const longest = Math.max(1, ...text.split(/\s+/).map((w) => w.length));
  return `max(${floor}px, min(${size}, calc((${room}) / ${(longest * em).toFixed(2)})))`;
}
