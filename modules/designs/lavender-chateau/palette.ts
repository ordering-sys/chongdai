/**
 * Lavender Château's colours, artwork and small measuring helpers. Plum on linen is for
 * reading, ivory on deep cypress for actions. The flower supplies the purple; brass is
 * only ever working hardware, and amber is only the light at the end.
 */
export const LC = {
  linen: "#FCF9F2",
  limestone: "#E5D7BE",
  haze: "#D9D2E8",
  violet: "#796499",
  plum: "#483653",
  shutter: "#52746D",
  cypress: "#28483F",
  brass: "#A78956",
  evening: "#293750",
  amber: "#F3C78C",
} as const;

const DIR = "/templates/lavender-chateau";
const set = (name: string, small: number, large: number) => ({
  src: `${DIR}/${name}-${small}.webp`,
  srcSet: `${DIR}/${name}-${small}.webp ${small}w, ${DIR}/${name}-${large}.webp ${large}w`,
});

/**
 * The images set by markup (public/templates/lavender-chateau/, sources in ./README.md).
 * The view from the window, the stone, the wood of the casements and shutters, the paper and
 * the pressed stem are named in the stylesheets.
 */
export const ART = {
  /** The garden in layers, far to near, each by day and in the evening (Estate.tsx). */
  clouds: `${DIR}/clouds.webp`,
  far: [`${DIR}/far.webp`, `${DIR}/far-dusk.webp`],
  house: { shut: `${DIR}/house-shut.webp`, open: `${DIR}/house-day.webp`, dusk: `${DIR}/house-dusk.webp` },
  field: set("field", 1200, 2000),
  fieldDusk: `${DIR}/field-dusk.webp`,
  /** Only the light the lamp adds to the house in the evening, laid over it. */
  lamp: `${DIR}/lamp.webp`,
  linen: `${DIR}/linen-300.webp`,
  bundle: `${DIR}/bundle-520.webp`,
  stem: `${DIR}/stem-240.webp`,
  floretA: `${DIR}/floret-a.webp`,
  floretB: `${DIR}/floret-b.webp`,
  plate: `${DIR}/plate.webp`,
  handle: `${DIR}/handle.webp`,
  thumb: set("thumb", 280, 560),
  /** Needed for the very first picture, and only named in the stylesheet. */
  first: [`${DIR}/inside-1458.webp`, `${DIR}/leaf-l.webp`, `${DIR}/leaf-r.webp`],
} as const;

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

/** The couple as the window and the closing name them; a language the host left empty borrows the other. */
export function coupleNames(inv: Names): Names {
  return {
    groomKm: given(inv.groomKm) || given(inv.groomEn),
    brideKm: given(inv.brideKm) || given(inv.brideEn),
    groomEn: given(inv.groomEn) || given(inv.groomKm),
    brideEn: given(inv.brideEn) || given(inv.brideKm),
  };
}
