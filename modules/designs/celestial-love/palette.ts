/**
 * Celestial Love's colours, artwork and small measuring helpers: a private observatory
 * at dusk and the star atlas kept in it. Ivory on midnight for the sky, dark ink on
 * paper for the details. Brass is for paths and engraved edges; blush belongs to the
 * second star and the cosmos.
 */
export const CL = {
  ink: "#10152D",
  ultramarine: "#202C54",
  blue: "#344977",
  ivory: "#FAF6ED",
  paper: "#F4EEE2",
  brass: "#D6B77C",
  blush: "#E9B7C8",
  plum: "#30233B",
} as const;

const DIR = "/templates/celestial-love";
const set = (name: string, widths: number[]) => ({ src: `${DIR}/${name}-${widths[Math.min(1, widths.length - 1)]}.webp`, small: `${DIR}/${name}-${widths[0]}.webp`, srcSet: widths.map((w) => `${DIR}/${name}-${w}.webp ${w}w`).join(", ") });

/** Every image the design uses (public/templates/celestial-love/, sources in ./README.md). The paper tile is named in theme.css. */
export const ART = {
  /** The dome from inside, 9 : 16. The stone wall begins 71% of the way down. */
  dome: set("dome", [480, 720, 1080]),
  /** The terrace before dawn, 9 : 16. The railing is 86% of the way down. */
  terrace: set("terrace", [480, 720, 1080]),
  /** The dome round the column on wide screens. */
  wide: `${DIR}/dome-wide-1600.webp`,
  /** One brass ring each, 420 x 280 units with its centre in the middle (./orbit.ts). */
  ringA: set("ring-a", [480, 840]),
  ringB: set("ring-b", [480, 840]),
  clasp: set("clasp", [120, 320]),
  dial: `${DIR}/dial-560.webp`,
  /** Blush cosmos: the front bloom, one bloom from the side, the spray, and the spray pressed. */
  cosmos: set("cosmos", [240, 560]),
  cosmosStem: `${DIR}/cosmos-stem-360.webp`,
  spray: set("cosmos-spray", [360, 640]),
  pressed: `${DIR}/cosmos-pressed-340.webp`,
} as const;

/**
 * Font size for names: `size`, made smaller only when one word of `text` would
 * not fit across `room` (a CSS width), and never below `floor` px, where the word
 * wraps instead. `em` is the face's average width per character.
 */
export function fitWords(size: string, text: string, room: string, floor = 20, em = 0.52) {
  const longest = Math.max(1, ...text.split(/\s+/).map((w) => w.length));
  return `max(${floor}px, min(${size}, calc((${room}) / ${(longest * em).toFixed(2)})))`;
}

/** Font size for two names on one line: smaller for long ones, but no less than two thirds of `size`; past that they take a second line. */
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
