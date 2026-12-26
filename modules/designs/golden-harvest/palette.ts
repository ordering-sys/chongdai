/** Golden Harvest's artwork and small measuring helpers. Its colours are in the stylesheets. */

const DIR = "/templates/golden-harvest";

/** The images set by markup (public/templates/golden-harvest/, sources in ./README.md). Woven grounds are named in the stylesheets. */
export const ART = {
  /** The one field at its hours, and its far trees: the whole width, and the part a phone sees. */
  field: {
    dawn: { wide: `${DIR}/ground-dawn.webp`, tall: `${DIR}/ground-dawn-tall.webp` },
    morning: { wide: `${DIR}/ground-morning.webp`, tall: `${DIR}/ground-morning-tall.webp` },
    late: { wide: `${DIR}/ground-late.webp`, tall: `${DIR}/ground-late-tall.webp` },
  },
  trees: { wide: `${DIR}/trees.webp`, tall: `${DIR}/trees-tall.webp` },
  back: { wide: `${DIR}/back-wide.webp`, tall: `${DIR}/back-tall.webp` },
  near: `${DIR}/near.webp`,
  eave: `${DIR}/eave.webp`,
  heads: `${DIR}/heads.webp`,
  sunflower: `${DIR}/sunflower.webp`,
  sunpair: `${DIR}/sunpair.webp`,
  cross: `${DIR}/cross.webp`,
  stalkA: `${DIR}/stalk-a.webp`,
  stalkC: `${DIR}/stalk-c.webp`,
  bind: `${DIR}/bind.webp`,
  petals: [`${DIR}/petal-1.webp`, `${DIR}/petal-2.webp`, `${DIR}/petal-3.webp`],
  frond: `${DIR}/frond.webp`,
  tray: `${DIR}/tray.webp`,
  node: `${DIR}/stem-node.webp`,
  /** The mat's eight strips, one under the other (./mat.ts weaves them). */
  strips: `${DIR}/strips.webp`,
  thumb: `${DIR}/thumb.webp`,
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

/** Names that will take two lines under the frame, in one language or the other: the first scene then leaves them more room (`data-long`, scene.css). */
export const areLong = (n: Names) => (n.groomKm + n.brideKm).length > 20 || (n.groomEn + n.brideEn).length > 17 || undefined;
