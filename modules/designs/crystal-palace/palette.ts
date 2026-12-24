/**
 * Crystal Palace's colours, artwork and small measuring helpers. Slate dusk,
 * porcelain paper, frosted blue and polished silver. Candlelight belongs to the
 * chandelier, what it reflects in, and a finished action, and to nothing else.
 */
export const CP = {
  slate: "#1B293B",
  ink: "#172337",
  sapphire: "#334B64",
  frost: "#DCE8F2",
  moonstone: "#EDF2F5",
  porcelain: "#FCFAF5",
  silver: "#B8C5D1",
  candle: "#F5D7A1",
} as const;

const DIR = "/templates/crystal-palace";
const set = (name: string, widths: number[]) => ({ src: `${DIR}/${name}-${widths[Math.min(1, widths.length - 1)]}.webp`, srcSet: widths.map((w) => `${DIR}/${name}-${w}.webp ${w}w`).join(", ") });

/** Every image the design uses (public/templates/crystal-palace/, sources in ./README.md). */
export const ART = {
  /** The hall at blue hour, 9 : 16. The floor meets the walls 58 to 62% of the way down. */
  dusk: set("ballroom-dusk", [480, 720, 1080]),
  /** The same picture with the chandelier's light on the ceiling and the floor. */
  lit: set("ballroom-lit", [480, 720, 1080]),
  /** The same, out of focus, for the closing. */
  soft: `${DIR}/ballroom-soft-540.webp`,
  /** The hall round the column on wide screens. */
  wide: `${DIR}/ballroom-wide-1600.webp`,
  /** One fixture photographed once: dark, and with its glass and candles lit. Both have the same outline. */
  chandelier: set("chandelier", [520, 900]),
  chandelierLit: set("chandelier-lit", [520, 900]),
  flame: `${DIR}/flame-48.webp`,
  pendant: `${DIR}/pendant-240.webp`,
  pendantLit: `${DIR}/pendant-lit-240.webp`,
  prism: `${DIR}/prism-96.webp`,
  prismLit: `${DIR}/prism-lit-96.webp`,
  /** Step-cut stones between silver edges; the opening is clear (`.cp-aperture` in theme.css has its measurements). */
  frame: set("portrait-frame", [480, 860]),
  dateFrame: `${DIR}/date-frame-600.webp`,
  ledge: `${DIR}/ledge-1080.webp`,
  /** White gardenia (Gardenia jasminoides), cut from photographs. */
  gardenia: set("gardenia", [420, 860]),
  stem: `${DIR}/gardenia-stem-560.webp`,
  bloom: `${DIR}/gardenia-bloom-220.webp`,
  pressed: `${DIR}/gardenia-pressed-380.webp`,
  emboss: `${DIR}/gardenia-emboss-360.webp`,
  petals: [`${DIR}/petal-1-72.webp`, `${DIR}/petal-2-72.webp`],
} as const;

/**
 * The candles, from the middle outward: where each wick is, in % of the
 * fixture's own picture, how large its flame is, and which tier it belongs to.
 */
export const LAMPS = [
  { x: 36.16, y: 38.2, s: 1, tier: 0 }, { x: 65.99, y: 37.9, s: 1, tier: 0 },
  { x: 19.77, y: 33, s: 0.74, tier: 1 }, { x: 81.36, y: 33.4, s: 0.74, tier: 1 },
  { x: 12.99, y: 36, s: 0.95, tier: 2 }, { x: 86.1, y: 38, s: 0.95, tier: 2 },
  { x: 8.81, y: 33.3, s: 0.88, tier: 3 }, { x: 91.41, y: 34.3, s: 0.88, tier: 3 },
] as const;

/** The design's ease: glass coming to rest. */
export const REST = [0.22, 0.7, 0.2, 1] as const;

/**
 * Font size for names: `size`, made smaller only when one word of `text` would
 * not fit across `room` (a CSS width), and never below `floor` px, where the word
 * wraps instead. `em` is the face's average width per character.
 */
export function fitWords(size: string, text: string, room: string, floor = 20, em = 0.54) {
  const longest = Math.max(1, ...text.split(/\s+/).map((w) => w.length));
  return `max(${floor}px, min(${size}, calc((${room}) / ${(longest * em).toFixed(2)})))`;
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
