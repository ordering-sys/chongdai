import type { CSSProperties } from "react";

/** Royal Maroon's artwork (public/templates/royal-frame/, sources in ./README.md) and small measuring helpers. */

const DIR = "/templates/royal-frame";

export const ART = {
  spray: `${DIR}/spray.webp`,
  bloom: `${DIR}/bloom.webp`,
  bloomSmall: `${DIR}/bloom-small.webp`,
  half: `${DIR}/half.webp`,
  arch: `${DIR}/arch.webp`,
  kbach: `${DIR}/kbach.webp`,
  cap: `${DIR}/cap.webp`,
  plate: `${DIR}/plate.webp`,
  pull: `${DIR}/pull.webp`,
  bolt: `${DIR}/bolt.webp`,
  diamond: `${DIR}/diamond.webp`,
  envelope: `${DIR}/envelope.webp`,
  giftbox: `${DIR}/giftbox.webp`,
} as const;

/** The template's own colours as CSS variables, so a change to its saved theme repaints the lacquer, the paper's ink and the gold lines. */
export const themeVars = (t: { bg: string; fg: string; accent: string }) => ({ "--rf-bg": t.bg, "--rf-fg": t.fg, "--rf-accent": t.accent }) as CSSProperties;

/**
 * Font size for names: `size`, made smaller only when the longest word of `text` would not
 * fit across `room` (a CSS width), and never under `floor` px, where the word wraps instead.
 * `em` is the face's average width for one character.
 */
export function fitWord(size: string, text: string, room: string, floor: number, em: number) {
  const longest = Math.max(1, ...text.split(/\s+/).map((w) => w.length));
  return `max(${floor}px, min(${size}, calc((${room}) / ${(longest * em).toFixed(2)})))`;
}

export type Names = { groomKm: string; brideKm: string; groomEn: string; brideEn: string };

/** Last word of a name ("Sok Dara" → "Dara"). */
const given = (s: string) => s.trim().split(/\s+/).at(-1) ?? "";

/** The couple as the first scene and the closing name them; a language the host left empty borrows the other. */
export function coupleNames(inv: Names): Names {
  return {
    groomKm: given(inv.groomKm) || given(inv.groomEn),
    brideKm: given(inv.brideKm) || given(inv.brideEn),
    groomEn: given(inv.groomEn) || given(inv.groomKm),
    brideEn: given(inv.brideEn) || given(inv.brideKm),
  };
}

/** "D & S", for the medallion under the portrait. */
export const initials = (n: Names) => [n.groomEn, n.brideEn].map((s) => s.charAt(0).toUpperCase());

/** The classes a name needs where English is set, if the host wrote it only in Khmer: Khmer is never slanted, and stands taller. */
export const upright = (name: string) => (/[\u1780-\u17FF]/.test(name) ? "font-moul text-[0.7em] leading-[1.9] not-italic" : undefined);
