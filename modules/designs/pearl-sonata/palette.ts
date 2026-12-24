/**
 * Pearl Sonata's colours, artwork and small measuring helpers. Aubergine on ivory is for
 * reading, pearl white on mulberry for actions; rose gold is only ever metal.
 */
export const PS = {
  pearl: "#FCFAF6",
  ivory: "#F4EDE4",
  oyster: "#D9D3CF",
  blush: "#EBD3D3",
  rose: "#BC7783",
  gold: "#BA896E",
  mulberry: "#67394E",
  ink: "#392936",
  plum: "#302432",
} as const;

const DIR = "/templates/pearl-sonata";

/** The images set by markup (public/templates/pearl-sonata/, sources in ./README.md). Grounds, papers and small marks are named in the stylesheets. */
export const ART = {
  tray: `${DIR}/tray.webp`,
  necklace: `${DIR}/necklace.webp`,
  /** One light passing down the strand, 14 frames of 480 by 643 in two rows of seven. */
  ripple: `${DIR}/ripple.webp`,
  lid: `${DIR}/lid.webp`,
  lining: `${DIR}/lining.webp`,
  wall: `${DIR}/wall.webp`,
  claspPlate: `${DIR}/clasp-plate.webp`,
  claspTongue: `${DIR}/clasp-tongue.webp`,
  claspPearl: `${DIR}/clasp-pearl.webp`,
  sprig: `${DIR}/sprig.webp`,
  petalA: `${DIR}/petal-a.webp`,
  petalB: `${DIR}/petal-b.webp`,
  /** The same two, nearer than the lens can focus. */
  petalNearA: `${DIR}/petal-near-a.webp`,
  petalNearB: `${DIR}/petal-near-b.webp`,
  macro: `${DIR}/macro.webp`,
  macroWide: `${DIR}/macro-wide.webp`,
  pendantCover: `${DIR}/pend-cover.webp`,
  locketLeft: `${DIR}/locket-left.webp`,
  locketRight: `${DIR}/locket-right.webp`,
  locketHinge: `${DIR}/locket-hinge.webp`,
  plateCamellia: `${DIR}/plate-camellia.webp`,
  platePlain: `${DIR}/plate-plain.webp`,
  setting: `${DIR}/setting.webp`,
  thumb: { src: `${DIR}/thumb-280.webp`, srcSet: `${DIR}/thumb-280.webp 280w, ${DIR}/thumb-560.webp 560w` },
} as const;

/** Names that will take two lines on the first screen, in one language or the other: the case then leaves them more room (`data-long`, case.css). */
export const areLong = (n: Names) => (n.groomKm + n.brideKm).length > 20 || (n.groomEn + n.brideEn).length > 17 || undefined;

/**
 * Font size for names: `size`, made smaller only when the longest word of `text` would
 * not fit across `room` (a CSS width), and never under `floor` px, where the word wraps
 * instead. `em` is the face's average width for one character.
 */
export function fitWord(size: string, text: string, room: string, floor: number, em: number) {
  const longest = Math.max(1, ...text.split(/\s+/).map((w) => w.length));
  return `max(${floor}px, min(${size}, calc((${room}) / ${(longest * em).toFixed(2)})))`;
}

export type Names = { groomKm: string; brideKm: string; groomEn: string; brideEn: string };

/** Last word of a name ("Sok Dara" → "Dara"). */
const given = (s: string) => s.trim().split(/\s+/).at(-1) ?? "";

/** The couple as the lid and the closing name them; a language the host left empty borrows the other. */
export function coupleNames(inv: Names): Names {
  return {
    groomKm: given(inv.groomKm) || given(inv.groomEn),
    brideKm: given(inv.brideKm) || given(inv.brideEn),
    groomEn: given(inv.groomEn) || given(inv.groomKm),
    brideEn: given(inv.brideEn) || given(inv.brideKm),
  };
}

/** The first letters engraved opposite an only photograph ("D & S"); from the Khmer names when there are no English ones. */
export const initials = (n: Names) => [n.groomEn, n.brideEn].map((s) => [...new Intl.Segmenter("km", { granularity: "grapheme" }).segment(s)][0]?.segment.toUpperCase() ?? "");
