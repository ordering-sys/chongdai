/**
 * Autumn Serenade's colours, artwork and small measuring helpers: an afternoon
 * concert at a country house. Paper and walnut do most of the work; copper and
 * oxblood are accents, brass is only for things made of brass.
 */
export const AS = {
  walnut: "#43291F",
  espresso: "#30221F",
  mahogany: "#522E24",
  oxblood: "#702F31",
  sienna: "#A6482E",
  copper: "#BF673B",
  brass: "#B18B52",
  paper: "#FAF3E6",
  ivory: "#FCF8EE",
  linen: "#E8DDC9",
  olive: "#596047",
  evening: "#29384A",
} as const;

const DIR = "/templates/autumn-serenade";
const set = (name: string, widths: number[]) => ({ src: `${DIR}/${name}-${widths[Math.min(1, widths.length - 1)]}.webp`, small: `${DIR}/${name}-${widths[0]}.webp`, srcSet: widths.map((w) => `${DIR}/${name}-${w}.webp ${w}w`).join(", ") });

/** Every image the design uses (public/templates/autumn-serenade/, sources in ./README.md). Materials that repeat are named in theme.css. */
export const ART = {
  /** The music room, 9 : 16. The piano's top begins 68.1% of the way down. */
  room: set("room", [480, 720, 1080]),
  /** The same picture at blue hour, with one lamp on. */
  evening: set("evening", [480, 720, 1080]),
  /** The room round the column on wide screens. */
  wide: `${DIR}/room-wide-1600.webp`,
  avenue: set("avenue", [480, 640]),
  /** The avenue again as an engraving, for a cover without a photo. */
  engraving: `${DIR}/engraving-600.webp`,
  branch: `${DIR}/branch-760.webp`,
  clasp: `${DIR}/clasp-200.webp`,
  roundel: `${DIR}/roundel-240.webp`,
  corner: `${DIR}/corner-120.webp`,
  /** Copper-orange dahlia ("David Howard"), and its apricot sister with a bud. */
  dahlia: set("dahlia", [240, 640]),
  dahliaSpray: `${DIR}/dahlia-spray-520.webp`,
  dahliaPressed: `${DIR}/dahlia-pressed-420.webp`,
} as const;

/**
 * The maple leaves: each picture's size, and where the end of its stem is (in %),
 * which is the point it lifts and turns by. Every leaf has a soft shadow of its own shape.
 */
export const LEAVES = {
  copper: { w: 499, h: 560, stem: "54% 99%", large: `${DIR}/leaf-copper-560.webp`, small: `${DIR}/leaf-copper-180.webp`, shadow: `${DIR}/leaf-copper-shadow.webp` },
  gold: { w: 560, h: 560, stem: "50.5% 99%", large: `${DIR}/leaf-gold-560.webp`, small: `${DIR}/leaf-gold-180.webp`, shadow: `${DIR}/leaf-gold-shadow.webp` },
  oxblood: { w: 392, h: 560, stem: "53% 99%", large: `${DIR}/leaf-oxblood-560.webp`, small: `${DIR}/leaf-oxblood-180.webp`, shadow: `${DIR}/leaf-oxblood-shadow.webp` },
  amber: { w: 476, h: 560, stem: "4% 98%", large: `${DIR}/leaf-amber-560.webp`, small: `${DIR}/leaf-amber-180.webp`, shadow: `${DIR}/leaf-amber-shadow.webp` },
  wine: { w: 420, h: 420, stem: "43% 99%", large: `${DIR}/leaf-wine-420.webp`, small: `${DIR}/leaf-wine-180.webp`, shadow: `${DIR}/leaf-wine-shadow.webp` },
} as const;
export type LeafKind = keyof typeof LEAVES;

/**
 * Font size for names: `size`, made smaller only when one word of `text` would
 * not fit across `room` (a CSS width), and never below `floor` px, where the word
 * wraps instead. `em` is the face's average width per character.
 */
export function fitWords(size: string, text: string, room: string, floor = 20, em = 0.5) {
  const longest = Math.max(1, ...text.split(/\s+/).map((w) => w.length));
  return `max(${floor}px, min(${size}, calc((${room}) / ${(longest * em).toFixed(2)})))`;
}

/** Font size for two names on a strip: on one line if that takes no less than two thirds of `size`; longer names keep that and take two lines. */
export function fitLine(size: string, text: string, room: string, em: number) {
  return `max(calc((${size}) * 0.66), min(${size}, calc((${room}) / ${((text.length + 1.5) * em).toFixed(2)})))`;
}

export type Names = { groomKm: string; brideKm: string; groomEn: string; brideEn: string };

/** Last word of a name ("Sok Dara" → "Dara"). */
const last = (s: string) => s.trim().split(/\s+/).at(-1) ?? "";

/** The couple as the cover calls them; a language the host left empty borrows the other. */
export function coupleNames(inv: Names): Names {
  return {
    groomKm: last(inv.groomKm) || last(inv.groomEn),
    brideKm: last(inv.brideKm) || last(inv.brideEn),
    groomEn: last(inv.groomEn) || last(inv.groomKm),
    brideEn: last(inv.brideEn) || last(inv.brideKm),
  };
}

/** A guest whose short English name stays on one line when their greeting wraps. */
export function oneLineName<T extends { nameKm: string; nameEn: string }>(guest: T): T {
  const name = guest.nameEn.trim() || guest.nameKm;
  return { ...guest, nameEn: name.length <= 20 ? name.replace(/\s+/g, "\u00a0") : name };
}
