/**
 * Silk & Stone's colours, artwork and small measuring helpers: a courtyard of honed
 * marble and lime plaster in morning sun. Charcoal on chalk is for reading, white on
 * deep olive for actions. Bronze is only ever hardware (the pull, the rail, the track),
 * and terracotta only marks what is selected.
 */
export const SS = {
  chalk: "#FAF8F3",
  silk: "#F2EDE3",
  marble: "#E3DBCE",
  limestone: "#CCBBA7",
  taupe: "#918272",
  bronze: "#8C694A",
  terracotta: "#914B3B",
  olive: "#38483D",
  ink: "#282723",
} as const;

const DIR = "/templates/silk-and-stone";
const set = (name: string, small: number, large: number) => ({
  src: `${DIR}/${name}-${small}.webp`,
  srcSet: `${DIR}/${name}-${small}.webp ${small}w, ${DIR}/${name}-${large}.webp ${large}w`,
});

/**
 * Every image the design uses (public/templates/silk-and-stone/, sources in ./README.md).
 * The courtyard's layers were made for one scene of 1080 x 1920 units; where each one
 * stands is in scene.css. The stone, plaster and paper tiles, the bronze rail and track
 * and the bloom of a sent reply are named in the stylesheets.
 */
export const ART = {
  yard: set("yard", 720, 1080),
  /** The same courtyard at dusk, looking out through the open arch. */
  dusk: set("dusk", 720, 1080),
  /** The same wall and floor carried on past both sides, at the same scale. */
  wide: `${DIR}/yard-wide-1920.webp`,
  arch: set("arch", 720, 1215),
  niche: `${DIR}/niche-568.webp`,
  shade: `${DIR}/shade-780.webp`,
  silk: `${DIR}/silk-375.webp`,
  vase: `${DIR}/anthurium-580.webp`,
  /** One slab of marble. Each wall shows its own half, so the vein runs straight on across the seam. */
  slab: set("slab", 864, 1296),
  pull: `${DIR}/pull-260.webp`,
  pullShadow: `${DIR}/pull-shadow-260.webp`,
  side: `${DIR}/side-440.webp`,
  leaf: `${DIR}/leaf.webp`,
  thumb: set("thumb", 280, 560),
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

/** The couple as the walls and the portrait name them; a language the host left empty borrows the other. */
export function coupleNames(inv: Names): Names {
  return {
    groomKm: given(inv.groomKm) || given(inv.groomEn),
    brideKm: given(inv.brideKm) || given(inv.brideEn),
    groomEn: given(inv.groomEn) || given(inv.groomKm),
    brideEn: given(inv.brideEn) || given(inv.brideKm),
  };
}
