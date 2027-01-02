import type { CSSProperties } from "react";

/** Balloon Sky's artwork (public/templates/birthday-balloon-sky/, sources in ./README.md) and small helpers. */

const DIR = "/templates/birthday-balloon-sky",
  art = <K extends string>(...names: K[]) =>
    Object.fromEntries(names.map((n) => [n, `${DIR}/${n}.webp`])) as Record<K, string>;

export const ART = art(
  "sky",
  "wide",
  "cloud0",
  "cloud1",
  "cloud2",
  "bank",
  "below",
  "meadow",
  "canopy",
  "lining",
  "back",
  "body",
  "earl",
  "earr",
  "head",
  "rail",
  "eyel",
  "eyer",
  "paws",
  "knot",
  "loop",
  "bead",
  "rope",
  "daisy",
  "ray",
  "b-pink",
  "b-lemon",
  "b-blue",
  "b-white",
  "b-coral",
  "b-mint",
  "spar",
  "hub",
  "clamp",
  "pole",
  "sock",
  "quilt",
  "flap0",
  "flap1",
  "flap2",
  "flap3",
  "land",
  "landear",
  "card",
);

/** The template's own colours as CSS variables, so a change to its saved theme repaints the page. */
export const themeVars = (t: { bg: string; fg: string; accent: string; ctaFg: string }) =>
  ({ "--bs-canvas": t.bg, "--bs-ink": t.fg, "--bs-pink": t.accent }) as CSSProperties;

/** Deep ink, for names on light grounds. */
export const INK = "#17364D";

/**
 * Font size for names: `size`, made smaller only when the longest word of `text` would not fit
 * across `room` (a CSS width), and never under `floor` px, where the word wraps instead. `em` is
 * the face's average width for one character.
 */
export function fitWord(size: string, text: string, room: string, floor: number, em: number) {
  const longest = Math.max(1, ...text.split(/\s+/).map((w) => w.length));
  return `max(${floor}px, min(${size}, calc((${room}) / ${(longest * em).toFixed(2)})))`;
}
