/** Golden Lotus's artwork (public/templates/golden-lotus/, sources in ./README.md) and small measuring helpers. */

const DIR = "/templates/golden-lotus";

export const ART = {
  bud: `${DIR}/bud.webp`,
  half: `${DIR}/half.webp`,
  full: `${DIR}/full.webp`,
  fullSmall: `${DIR}/full-small.webp`,
  petal: `${DIR}/petal.webp`,
  leaf: `${DIR}/leaf.webp`,
  leafSoft: `${DIR}/leaf-soft.webp`,
  arch: `${DIR}/arch.webp`,
  rib: `${DIR}/rib.webp`,
  pivot: `${DIR}/pivot.webp`,
  goldBud: `${DIR}/gold-bud.webp`,
  silk: `${DIR}/silk.webp`,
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

/** The classes a name needs where English is set, if the host wrote it only in Khmer: Khmer is never slanted, and stands taller. */
export const upright = (name: string) => (/[\u1780-\u17FF]/.test(name) ? "font-moul text-[0.7em] leading-[1.9] not-italic" : undefined);
