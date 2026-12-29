import type { CSSProperties } from "react";

/** Rumduol's artwork (public/templates/rumduol/, sources in ./README.md) and small helpers. */

const DIR = "/templates/rumduol";

export const ART = {
  /** A yellow ylang-ylang on its own stem with one leaf; the stem goes up to the right. */
  sprig: `${DIR}/sprig.webp`,
  sprigSmall: `${DIR}/sprig-small.webp`,
  /** The same flower without its leaf. */
  bloom: `${DIR}/bloom.webp`,
  bloomSmall: `${DIR}/bloom-small.webp`,
  /** One palm strip lying across. */
  strip: `${DIR}/strip.webp`,
  knot: `${DIR}/knot.webp`,
} as const;

/** The template's own colours as CSS variables, so a change to its saved theme repaints the letter. */
export const themeVars = (t: { bg: string; fg: string; accent: string; ctaFg: string }) => ({ "--rd-bg": t.bg, "--rd-fg": t.fg, "--rd-accent": t.accent, "--rd-cta": t.ctaFg }) as CSSProperties;

/**
 * Font size for names: `size`, made smaller only when the longest word of `text` would not fit
 * across `room` (a CSS width), and never under `floor` px, where the word wraps instead. `em` is
 * the face's average width for one character.
 */
export function fitWord(size: string, text: string, room: string, floor: number, em: number) {
  const longest = Math.max(1, ...text.split(/\s+/).map((w) => w.length));
  return `max(${floor}px, min(${size}, calc((${room}) / ${(longest * em).toFixed(2)})))`;
}
