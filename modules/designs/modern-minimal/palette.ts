import type { CSSProperties } from "react";
import { formatEnglishDate, khmerDateParts, monthName } from "@/lib/khmer";

/** Jasmine's artwork (public/templates/modern-minimal/, sources in ./README.md) and small helpers. */

const DIR = "/templates/modern-minimal";

export const ART = {
  sprig: `${DIR}/sprig.webp`,
  sprigSmall: `${DIR}/sprig-small.webp`,
  /** The cluster of three blossoms, and its right and left flowers alone. Their leaves are cut by the photograph's sides, so those sides must meet an edge. */
  bouquet: `${DIR}/bouquet.webp`,
  bloomRight: `${DIR}/bloom-right.webp`,
  bloomLeft: `${DIR}/bloom-left.webp`,
  bud: `${DIR}/bud.webp`,
  petals: [`${DIR}/petal-a.webp`, `${DIR}/petal-b.webp`],
  blossom: `${DIR}/blossom.webp`,
  shadeLeaf: `${DIR}/shade-leaf.webp`,
  sunlight: `${DIR}/sunlight.webp`,
} as const;

/** The template's own colours as CSS variables, so a change to its saved theme repaints the page. */
export const themeVars = (t: { bg: string; fg: string; accent: string; ctaFg: string }) => ({ "--jm-bg": t.bg, "--jm-fg": t.fg, "--jm-accent": t.accent, "--jm-cta": t.ctaFg }) as CSSProperties;

export type DayParts = { day: string; weekday: string; monthYear: string };

/** The wedding day in pieces for each language, from the plain calendar date (never a time zone). Null without a date. */
export function dayParts(date: string): { km: DayParts; en: DayParts } | null {
  if (!date) return null;
  const [y, m, d] = date.split("-").map(Number);
  return {
    km: khmerDateParts(date),
    en: { day: String(d), weekday: formatEnglishDate(date).split(/[\s,]/)[0], monthYear: `${monthName(m - 1, "en")} ${y}` },
  };
}

/**
 * Font size for names: `size`, made smaller only when the longest word of `text` would not fit
 * across `room` (a CSS width), and never under `floor` px, where the word wraps instead. `em` is
 * the face's average width for one character.
 */
export function fitWord(size: string, text: string, room: string, floor: number, em: number) {
  const longest = Math.max(1, ...text.split(/\s+/).map((w) => w.length));
  return `max(${floor}px, min(${size}, calc((${room}) / ${(longest * em).toFixed(2)})))`;
}
