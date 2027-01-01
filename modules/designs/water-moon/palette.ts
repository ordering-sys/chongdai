import type { CSSProperties } from "react";

/** Water Moon's artwork (public/templates/water-moon/, sources in ./README.md) and small helpers. */

const DIR = "/templates/water-moon";

export type RiverScene = "river" | "rise";
/** The river as a still and as a loop, for tall and for wide windows. `river`: just above the water; `rise`: from higher up. */
export const RIVER: Record<RiverScene, { tall: string; wide: string; film: { tall: string; wide: string } }> = {
  river: { tall: `${DIR}/river-tall.webp`, wide: `${DIR}/river-wide.webp`, film: { tall: `${DIR}/river-tall.mp4`, wide: `${DIR}/river-wide.mp4` } },
  rise: { tall: `${DIR}/rise-tall.webp`, wide: `${DIR}/rise-wide.webp`, film: { tall: `${DIR}/rise-tall.mp4`, wide: `${DIR}/rise-wide.mp4` } },
};

export const ART = {
  door: { left: `${DIR}/door-l.webp`, right: `${DIR}/door-r.webp` },
  lock: `${DIR}/lock.webp`,
  pull: `${DIR}/pull.webp`,
  crown: `${DIR}/crown.webp`,
  rim: `${DIR}/rim.webp`,
  lantern: `${DIR}/lantern.webp`,
  candle: `${DIR}/candle.webp`,
  flame: `${DIR}/flame.webp`,
  hull: `${DIR}/hull.webp`,
  roof: `${DIR}/roof.webp`,
  crescent: `${DIR}/crescent.webp`,
  band: `${DIR}/band.webp`,
  point: `${DIR}/point.webp`,
  spray: `${DIR}/spray.webp`,
  florets: `${DIR}/florets.webp`,
  bloom: `${DIR}/bloom.webp`,
} as const;

/** The template's own colours as CSS variables, so a change to its saved theme repaints the page. */
export const themeVars = (t: { bg: string; fg: string; accent: string; ctaFg: string }) => ({ "--wm-indigo": t.bg, "--wm-ivory": t.fg, "--wm-amber": t.accent, "--wm-ink": t.ctaFg }) as CSSProperties;

/**
 * Font size for names: `size`, made smaller only when the longest word of `text` would not fit
 * across `room` (a CSS width), and never under `floor` px, where the word wraps instead. `em` is
 * the face's average width for one character.
 */
export function fitWord(size: string, text: string, room: string, floor: number, em: number) {
  const longest = Math.max(1, ...text.split(/\s+/).map((w) => w.length));
  return `max(${floor}px, min(${size}, calc((${room}) / ${(longest * em).toFixed(2)})))`;
}
