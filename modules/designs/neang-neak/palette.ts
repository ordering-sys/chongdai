/** Neang Neak Legend's artwork and small measuring helpers. Its colours are in the stylesheets. */

const DIR = "/templates/neang-neak";

/** The images set by markup (public/templates/neang-neak/, sources in ./README.md). The cloth and the QR's box are named in the stylesheets too. */
export const ART = {
  /** The pool at first light: the whole width, and the part a phone sees. */
  pool: { wide: `${DIR}/pool-wide.webp`, tall: `${DIR}/pool-tall.webp` },
  /** The same pool in two pieces, parted at its water line. */
  bank: { wide: `${DIR}/bank-wide.webp`, tall: `${DIR}/bank-tall.webp` },
  water: { wide: `${DIR}/water-wide.webp`, tall: `${DIR}/water-tall.webp` },
  under: { wide: `${DIR}/under-wide.webp`, tall: `${DIR}/under-tall.webp` },
  /** The Twin Naga Arch, for an upright portrait and for a broad one. */
  arch: { tall: `${DIR}/arch-tall.webp`, wide: `${DIR}/arch-wide.webp` },
  lily: `${DIR}/lily.webp`,
  lilyEdge: `${DIR}/lily-edge.webp`,
  pearl: `${DIR}/pearl.webp`,
  neak: `${DIR}/neak.webp`,
  thong: `${DIR}/thong.webp`,
  silk: `${DIR}/silk.webp`,
  leaves: [`${DIR}/leaf-1.webp`, `${DIR}/leaf-2.webp`, `${DIR}/leaf-3.webp`, `${DIR}/leaf-4.webp`],
  box: `${DIR}/box.webp`,
  thumb: { pool: `${DIR}/thumb-pool.webp`, arch: `${DIR}/thumb-arch.webp`, lily: `${DIR}/thumb-lily.webp` },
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

/** Names that will take two lines under the arch, in one language or the other: the first scene then leaves them more room (`data-long`, scene.css). */
export const areLong = (n: Names) => (n.groomKm + n.brideKm).length > 20 || (n.groomEn + n.brideEn).length > 19 || undefined;
