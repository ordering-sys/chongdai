/**
 * Scarlet Promise's colours, artwork and small measuring helpers. Ivory is for words on red,
 * ink for words on paper; brass is only ever metal: a cap, a clasp, a fine edge.
 */
export const SP = {
  lacquer: "#301518",
  cinnabar: "#781D27",
  scarlet: "#A92B32",
  carnation: "#C54745",
  ivory: "#FBF4E6",
  shadow: "#E8D8BD",
  brass: "#B58B4B",
  amber: "#F2C479",
  cypress: "#30483E",
  ink: "#292325",
} as const;

const DIR = "/templates/scarlet-promise";

/** The images set by markup (public/templates/scarlet-promise/, sources in ./README.md). Silk, paper and lacquer are named in the stylesheets. */
export const ART = {
  wall: { day: `${DIR}/wall-day.webp`, dayMid: `${DIR}/wall-day-mid.webp`, dayWide: `${DIR}/wall-day-wide.webp`, dusk: `${DIR}/wall-dusk.webp`, duskWide: `${DIR}/wall-dusk-wide.webp` },
  garden: { day: `${DIR}/garden-day.webp`, dayWide: `${DIR}/garden-day-wide.webp`, dusk: `${DIR}/garden-dusk.webp`, duskWide: `${DIR}/garden-dusk-wide.webp` },
  sprayTag: `${DIR}/spray-tag.webp`,
  /** Cut off at its right and lower sides, for the edge of a phone; and whole. */
  sprayCorner: `${DIR}/spray-corner.webp`,
  sprayFull: `${DIR}/spray-full.webp`,
  nearBloom: `${DIR}/near-bloom.webp`,
  petal: `${DIR}/petal.webp`,
  petalTurned: `${DIR}/petal-b.webp`,
  tie: `${DIR}/tie.webp`,
  tassel: `${DIR}/tassel.webp`,
  clasp: `${DIR}/clasp.webp`,
  marker: `${DIR}/marker.webp`,
  knot: `${DIR}/knot.webp`,
  seal: `${DIR}/seal.webp`,
  lanternOff: `${DIR}/lantern-unlit.webp`,
  lanternOn: `${DIR}/lantern-lit.webp`,
  ink: [1, 2, 3, 4].map((n) => `${DIR}/ink-${n}.webp`),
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

/** The couple as the scroll and the closing name them; a language the host left empty borrows the other. */
export function coupleNames(inv: Names): Names {
  return {
    groomKm: given(inv.groomKm) || given(inv.groomEn),
    brideKm: given(inv.brideKm) || given(inv.brideEn),
    groomEn: given(inv.groomEn) || given(inv.groomKm),
    brideEn: given(inv.brideEn) || given(inv.brideKm),
  };
}

/** Names that will take two lines on the silk, in one language or the other: the first scene then leaves them more room (`data-long`, scene.css). */
export const areLong = (n: Names) => (n.groomKm + n.brideKm).length > 20 || (n.groomEn + n.brideEn).length > 17 || undefined;
