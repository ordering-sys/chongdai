/** Khmer Kite's artwork and small measuring helpers. Its colours are in the stylesheets. */

const DIR = "/templates/khmer-kite";

/** The images set by markup (public/templates/khmer-kite/, sources in ./README.md). Bamboo, paper and the QR's frame are named in the stylesheets too. */
export const ART = {
  /** The high sky and the meadow: the whole width, and the part a phone sees. */
  sky: { wide: `${DIR}/sky-wide.webp`, tall: `${DIR}/sky-tall.webp` },
  meadow: { wide: `${DIR}/meadow-wide.webp`, tall: `${DIR}/meadow-tall.webp` },
  /** One cloud by itself, a long bank of them that turns into white below, and one that hangs out of the white above. */
  cloud: `${DIR}/cloud.webp`,
  bank: `${DIR}/bank.webp`,
  hem: `${DIR}/hem.webp`,
  /** The two Khleng Ek, both in the same box as the bow that lies across their top. */
  kite: { white: `${DIR}/kite-white.webp`, red: `${DIR}/kite-red.webp` },
  bow: `${DIR}/bow.webp`,
  kbach: `${DIR}/kbach.webp`,
  reel: `${DIR}/reel.webp`,
  grass: `${DIR}/grass.webp`,
  /** The morning glory: a spray for the frame, a pressed one, and its parts. */
  spray: `${DIR}/spray.webp`,
  pressed: `${DIR}/pressed.webp`,
  bloom: `${DIR}/bloom.webp`,
  bloomSide: `${DIR}/bloom-side.webp`,
  leaf: `${DIR}/leaf.webp`,
  buds: `${DIR}/buds.webp`,
  thumb: { sky: `${DIR}/thumb-sky.webp`, white: `${DIR}/thumb-white.webp`, red: `${DIR}/thumb-red.webp` },
} as const;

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

/** The first letter of a name, for the couple's mark. In Khmer that is the bare letter, without its vowel or its foot. */
export const initial = (name: string) => (Array.from(name)[0] ?? "").toUpperCase();

/** Names that will take two lines under the portrait, in one language or the other: the first scene then leaves them more room (`data-long`, scene.css). */
export const areLong = (n: Names) => (n.groomKm + n.brideKm).length > 20 || (n.groomEn + n.brideEn).length > 19 || undefined;
