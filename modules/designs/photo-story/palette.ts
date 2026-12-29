import type { CSSProperties } from "react";

/** Jade Garden's artwork (public/templates/photo-story/, sources in ./README.md) and small helpers. */

const DIR = "/templates/photo-story";

export const ART = {
  gateLeft: `${DIR}/gate-left.webp`,
  gateRight: `${DIR}/gate-right.webp`,
  trellis: `${DIR}/trellis.webp`,
  latch: `${DIR}/latch.webp`,
  latchBar: `${DIR}/latch-bar.webp`,
  /** The garden path, for the gate and the gallery. */
  garden: `${DIR}/garden.webp`,
  bench: `${DIR}/bench.webp`,
  /** Ivy that hangs in from an upper left edge, and its soft shadow. */
  strand: `${DIR}/strand.webp`,
  shade: `${DIR}/shade.webp`,
  spray: `${DIR}/spray.webp`,
  stem: `${DIR}/stem.webp`,
  bloom: `${DIR}/bloom.webp`,
  bloomSmall: `${DIR}/bloom-small.webp`,
  bud: `${DIR}/bud.webp`,
  limeWing: `${DIR}/lime-wing.webp`,
  limeBody: `${DIR}/lime-body.webp`,
  emeraldWing: `${DIR}/emerald-wing.webp`,
  emeraldBody: `${DIR}/emerald-body.webp`,
  bee: `${DIR}/bee.webp`,
  leaves: [`${DIR}/leaf-a.webp`, `${DIR}/leaf-b.webp`, `${DIR}/leaf-c.webp`],
} as const;

/** The template's own colours as CSS variables, so a change to its saved theme repaints the page. */
export const themeVars = (t: { bg: string; fg: string; accent: string }) => ({ "--jg-jade": t.bg, "--jg-ivory": t.fg, "--jg-gold": t.accent }) as CSSProperties;

/**
 * Font size for names: `size`, made smaller only when the longest word of `text` would not fit
 * across `room` (a CSS width), and never under `floor` px, where the word wraps instead. `em` is
 * the face's average width for one character.
 */
export function fitWord(size: string, text: string, room: string, floor: number, em: number) {
  const longest = Math.max(1, ...text.split(/\s+/).map((w) => w.length));
  return `max(${floor}px, min(${size}, calc((${room}) / ${(longest * em).toFixed(2)})))`;
}
