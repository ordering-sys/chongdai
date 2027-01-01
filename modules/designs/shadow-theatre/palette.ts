import type { CSSProperties } from "react";

/** Shadow Theatre's artwork (public/templates/shadow-theatre/, sources in ./README.md) and small helpers. */

const DIR = "/templates/shadow-theatre";

/** The woven screen with the lamp behind it, for tall and for wide windows. */
export const CLOTH = { tall: `${DIR}/cloth-tall.webp`, wide: `${DIR}/cloth-wide.webp` };

export type Pattern = "a" | "b";
/** The puppets' pieces. Both birds share one body and one tail; each has its own crest and its own wing. */
export const BIRD = {
  body: `${DIR}/body.webp`,
  tail: `${DIR}/tail.webp`,
  head: { a: `${DIR}/head-a.webp`, b: `${DIR}/head-b.webp` },
  wing: { a: `${DIR}/wing-a.webp`, b: `${DIR}/wing-b.webp` },
  /** A wing's shadow, out of focus already: no live blur anywhere. */
  shade: `${DIR}/wing-shade.webp`,
} as const;

export const ART = {
  door: { left: `${DIR}/door-l.webp`, right: `${DIR}/door-r.webp` },
  glow: { left: `${DIR}/glow-l.webp`, right: `${DIR}/glow-r.webp` },
  lock: `${DIR}/lock.webp`,
  pull: `${DIR}/pull.webp`,
  arch: `${DIR}/arch.webp`,
  rail: `${DIR}/rail.webp`,
  arc: `${DIR}/arc.webp`,
  branch: `${DIR}/branch.webp`,
  branchShade: `${DIR}/branch-shade.webp`,
  spray: `${DIR}/spray.webp`,
  bloom: `${DIR}/bloom.webp`,
} as const;

/** The template's own colours as CSS variables, so a change to its saved theme repaints the page. */
export const themeVars = (t: { bg: string; fg: string; accent: string; ctaFg: string }) => ({ "--st-night": t.bg, "--st-ivory": t.fg, "--st-amber": t.accent, "--st-ink": t.ctaFg }) as CSSProperties;

/**
 * Font size for names: `size`, made smaller only when the longest word of `text` would not fit
 * across `room` (a CSS width), and never under `floor` px, where the word wraps instead. `em` is
 * the face's average width for one character.
 */
export function fitWord(size: string, text: string, room: string, floor: number, em: number) {
  const longest = Math.max(1, ...text.split(/\s+/).map((w) => w.length));
  return `max(${floor}px, min(${size}, calc((${room}) / ${(longest * em).toFixed(2)})))`;
}
