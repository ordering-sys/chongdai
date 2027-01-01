import type { CSSProperties } from "react";

/** Peacock Dance's artwork (public/templates/peacock-dance/, sources in ./README.md) and small helpers. */

const DIR = "/templates/peacock-dance";

export const ART = {
  /** The real display: a film, its first and last frame, and the same garden without the bird. */
  film: { tall: `${DIR}/display-tall.mp4`, wide: `${DIR}/display-wide.mp4` },
  first: { tall: `${DIR}/display-first-tall.webp`, wide: `${DIR}/display-first-wide.webp` },
  last: { tall: `${DIR}/display-last-tall.webp`, wide: `${DIR}/display-last-wide.webp` },
  clearing: { tall: `${DIR}/clearing-tall.webp`, wide: `${DIR}/clearing-wide.webp` },
  /** Leaves close by, above and below the tall film. */
  near: `${DIR}/near-tall.webp`,
  haze: { tall: `${DIR}/haze-tall.webp`, wide: `${DIR}/haze-wide.webp` },
  bush: `${DIR}/bush.webp`,
  leaf: { left: `${DIR}/leaf-l.webp`, right: `${DIR}/leaf-r.webp` },
  eye: `${DIR}/eye.webp`,
  oval: `${DIR}/oval.webp`,
  feather: `${DIR}/feather.webp`,
  fan: `${DIR}/fan.webp`,
  tip: `${DIR}/tip.webp`,
  spray: `${DIR}/spray.webp`,
  floret: `${DIR}/floret.webp`,
  cluster: `${DIR}/cluster.webp`,
  head: `${DIR}/head.webp`,
} as const;

/** The template's own colours as CSS variables, so a change to its saved theme repaints the page. */
export const themeVars = (t: { bg: string; fg: string; accent: string; ctaFg: string }) => ({ "--pd-ivory": t.bg, "--pd-ink": t.fg, "--pd-cobalt": t.accent, "--pd-cta": t.ctaFg }) as CSSProperties;

/**
 * Font size for names: `size`, made smaller only when the longest word of `text` would not fit
 * across `room` (a CSS width), and never under `floor` px, where the word wraps instead. `em` is
 * the face's average width for one character.
 */
export function fitWord(size: string, text: string, room: string, floor: number, em: number) {
  const longest = Math.max(1, ...text.split(/\s+/).map((w) => w.length));
  return `max(${floor}px, min(${size}, calc((${room}) / ${(longest * em).toFixed(2)})))`;
}
