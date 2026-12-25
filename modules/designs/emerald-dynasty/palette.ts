/** Emerald Dynasty's artwork and small measuring helpers. Its colours are in the stylesheets. */

const DIR = "/templates/emerald-dynasty";

/** The images set by markup (public/templates/emerald-dynasty/, sources in ./README.md). Stone and silk grounds are named in the stylesheets. */
export const ART = {
  bough: { src: `${DIR}/bough-800.webp`, srcSet: `${DIR}/bough-800.webp 800w, ${DIR}/bough-1400.webp 1400w` },
  sealRing: `${DIR}/seal-ring.webp`,
  sealCore: `${DIR}/seal-core.webp`,
  rim: `${DIR}/rim.webp`,
  rimWide: `${DIR}/rim-wide.webp`,
  court: { day: `${DIR}/court-day-1080.webp`, dayWide: `${DIR}/court-day-wide.webp`, dusk: `${DIR}/court-dusk-1080.webp`, duskWide: `${DIR}/court-dusk-wide.webp` },
  ledge: `${DIR}/ledge-1080.webp`,
  ledgeWide: `${DIR}/ledge-wide.webp`,
  petal: `${DIR}/petal-2.webp`,
  petalTurned: `${DIR}/petal-3.webp`,
  petalRest: `${DIR}/petal-rest.webp`,
  sewn: `${DIR}/sewn.webp`,
  pressed: `${DIR}/pressed.webp`,
  dateDial: `${DIR}/date-dial.webp`,
  marker: `${DIR}/marker.webp`,
  markerLit: `${DIR}/marker-lit.webp`,
  bezel: `${DIR}/dial-bezel.webp`,
  ring: `${DIR}/dial-ring.webp`,
  core: `${DIR}/dial-core.webp`,
  grip: `${DIR}/dial-grip.webp`,
  thumbSeal: `${DIR}/thumb-seal.webp`,
  thumb: { src: `${DIR}/thumb-280.webp`, srcSet: `${DIR}/thumb-280.webp 280w, ${DIR}/thumb-560.webp 560w` },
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

/** The couple as the cover and the closing name them; a language the host left empty borrows the other. */
export function coupleNames(inv: Names): Names {
  return {
    groomKm: given(inv.groomKm) || given(inv.groomEn),
    brideKm: given(inv.brideKm) || given(inv.brideEn),
    groomEn: given(inv.groomEn) || given(inv.groomKm),
    brideEn: given(inv.brideEn) || given(inv.brideKm),
  };
}

/** Names that will take two lines under the seal, in one language or the other: the first scene then leaves them more room (`data-long`, scene.css). */
export const areLong = (n: Names) => (n.groomKm + n.brideKm).length > 20 || (n.groomEn + n.brideEn).length > 17 || undefined;
