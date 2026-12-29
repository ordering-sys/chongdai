import type { CSSProperties } from "react";
import { khmerDateParts } from "@/lib/khmer";

/** Classic Ivory's artwork (public/templates/classic-ivory/, sources in ./README.md) and small helpers. */

const DIR = "/templates/classic-ivory";

export const ART = {
  /** An arched spray of ivory freesias with closed buds. */
  spray: `${DIR}/spray.webp`,
  spraySmall: `${DIR}/spray-small.webp`,
  /** One open freesia, and one closed bud whose left end is cut: lay that end against an edge. */
  bloom: `${DIR}/bloom.webp`,
  bloomSmall: `${DIR}/bloom-small.webp`,
  bud: `${DIR}/bud.webp`,
  /** The thread lying across the paper from one hole to another, and the loop at the end of the letter. */
  stitch: `${DIR}/stitch.webp`,
  loop: `${DIR}/loop.webp`,
} as const;

/** The middle of the thread in `loop` (900 × 621), from its left hole to its right one. */
export const LOOP = "M107 441L122 448L156 461L194 470L232 475L271 476L310 475L349 471L388 465L426 456L463 444L500 430L535 412L568 392L598 367L625 339L647 306L662 271L668 232L660 194L640 161L611 135L576 118L538 108L499 104L461 107L423 116L388 134L360 161L342 195L337 234L343 272L358 308L381 340L408 368L439 392L472 412L507 430L544 444L581 455L619 464L657 469L696 471L734 470L768 463L791 448L793 441";

/** The template's own colours as CSS variables, so a change to its saved theme repaints the letter. */
export const themeVars = (t: { bg: string; fg: string; accent: string; ctaFg: string }) => ({ "--ci-bg": t.bg, "--ci-fg": t.fg, "--ci-accent": t.accent, "--ci-cta": t.ctaFg }) as CSSProperties;

/** The day of the month in each language's numerals, from the plain calendar date (never a time zone). */
export const dayOf = (date: string) => ({ km: khmerDateParts(date).day, en: String(Number(date.split("-")[2])) });

/**
 * Font size for names: `size`, made smaller only when the longest word of `text` would not fit
 * across `room` (a CSS width), and never under `floor` px, where the word wraps instead. `em` is
 * the face's average width for one character.
 */
export function fitWord(size: string, text: string, room: string, floor: number, em: number) {
  const longest = Math.max(1, ...text.split(/\s+/).map((w) => w.length));
  return `max(${floor}px, min(${size}, calc((${room}) / ${(longest * em).toFixed(2)})))`;
}
