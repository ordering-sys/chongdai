import type { CSSProperties } from "react";

/** Butterfly Waltz's artwork (public/templates/butterfly-waltz/, sources in ./README.md) and small helpers. */

const DIR = "/templates/butterfly-waltz";

/** The same meadow in three lights, for tall and for wide windows. */
export const MEADOW = {
  morning: { tall: `${DIR}/morning.webp`, wide: `${DIR}/morning-wide.webp` },
  midday: { tall: `${DIR}/midday.webp`, wide: `${DIR}/midday-wide.webp` },
  golden: { tall: `${DIR}/golden.webp`, wide: `${DIR}/golden-wide.webp` },
} as const;

/** `a`: the peach lead. `b`: the smaller cream companion. */
export type Kind = "a" | "b";
export const FLY = {
  wing: { a: `${DIR}/wing-a.webp`, b: `${DIR}/wing-b.webp` },
  body: { a: `${DIR}/body-a.webp`, b: `${DIR}/body-b.webp` },
  folded: `${DIR}/folded.webp`,
} as const;

export const ART = {
  door: { left: `${DIR}/door-l.webp`, right: `${DIR}/door-r.webp` },
  heart: `${DIR}/heart.webp`,
  /** One paper wing in four washes, side by side. */
  paperWings: `${DIR}/paper-wings.webp`,
  /** Grass with sweet peas growing in it, see-through above. */
  bank: `${DIR}/bank.webp`,
  seal: `${DIR}/seal.webp`,
  album: `${DIR}/album.webp`,
  spray: `${DIR}/spray.webp`,
  cream: `${DIR}/cream.webp`,
  bud: `${DIR}/bud.webp`,
} as const;

/** The template's own colours as CSS variables, so a change to its saved theme repaints the page. */
export const themeVars = (t: { bg: string; fg: string; accent: string; ctaFg: string }) => ({ "--bw-cream": t.bg, "--bw-ink": t.fg, "--bw-teal": t.accent, "--bw-cta": t.ctaFg }) as CSSProperties;

/**
 * Font size for names: `size`, made smaller only when the longest word of `text` would not fit
 * across `room` (a CSS width), and never under `floor` px, where the word wraps instead. `em` is
 * the face's average width for one character.
 */
export function fitWord(size: string, text: string, room: string, floor: number, em: number) {
  const longest = Math.max(1, ...text.split(/\s+/).map((w) => w.length));
  return `max(${floor}px, min(${size}, calc((${room}) / ${(longest * em).toFixed(2)})))`;
}
