/**
 * Parisian Letters' colours, artwork and small measuring helpers. Ivory paper
 * carries the page, French blue is its ink and its one line, hydrangea blue its
 * flowers. Claret appears only in the wax and brass only as metal. All text
 * colours are checked for 4.5 : 1 on the papers they stand on.
 */
export const PL = {
  porcelain: "#FBF8F1",
  cotton: "#F8F3E8",
  envelope: "#EFE9DC",
  linen: "#E8DDCA",
  powder: "#C6D7E6",
  hydrangea: "#9BB3CC",
  french: "#426587",
  deep: "#294B6B",
  ink: "#20364C",
  claret: "#86394A",
  brass: "#AC895D",
  champagne: "#D6C09A",
} as const;

const DIR = "/templates/parisian-letters";

/** Every image the design uses (public/templates/parisian-letters/, sources in ./README.md). */
export const ART = {
  /** A pale stone writing desk with a Paris window's light and a balcony's shadow across it, 9 : 16. */
  desk: { 720: `${DIR}/desk-720.webp`, 1080: `${DIR}/desk-1080.webp` },
  deskWide: `${DIR}/desk-wide-1920.webp`,
  /** The same desk after dark, under a lamp. */
  evening: { 720: `${DIR}/evening-720.webp`, 1080: `${DIR}/evening-1080.webp` },
  /** Paris roofs in mist, 2 : 3. */
  roofs: { 720: `${DIR}/roofs-720.webp`, 1080: `${DIR}/roofs-1080.webp` },
  /** The envelope's parts, all on one 1000 × 1060 canvas so they lie exactly over one another (`flapIn` is drawn tip up). */
  envelope: {
    back: `${DIR}/env-back.webp`,
    pocket: `${DIR}/env-pocket.webp`,
    flap: `${DIR}/env-flap.webp`,
    flapIn: `${DIR}/env-flap-in.webp`,
    shade: `${DIR}/env-shade.webp`,
  },
  seal: `${DIR}/wax-seal.webp`,
  /** The stamp's paper and engraving; the initials and year are live text (`WeddingStamp`). */
  stamp: `${DIR}/stamp.webp`,
  /** The stamp's engraving on its own, for an invitation without photos yet. */
  engraving: `${DIR}/engraving.webp`,
  /** Powder-blue hydrangea (Hydrangea macrophylla), cut from photographs. */
  corner: `${DIR}/hydrangea-corner.webp`,
  cornerSmall: `${DIR}/hydrangea-corner-420.webp`,
  hydrangea: `${DIR}/hydrangea-360.webp`,
  side: `${DIR}/hydrangea-side.webp`,
  floret: `${DIR}/floret-1.webp`,
  pressed: `${DIR}/pressed.webp`,
  pen: `${DIR}/pen.webp`,
  ribbon: `${DIR}/ribbon.webp`,
} as const;

/** The design's ease: paper pushed across a desk, quick to leave and slow to stop. */
export const GLIDE = [0.22, 0.61, 0.2, 1] as const;

/**
 * Font size for names: `size`, made smaller only when one word of `text` would
 * not fit across `room` (a CSS width), and never below `floor` px, where the word
 * wraps instead. `em` is the face's average width per character (script 0.42, Moul 0.42 per Khmer code point).
 */
export function fitWords(size: string, text: string, room: string, floor = 20, em = 0.42) {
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

/** The couple's Latin initials, or null when a name has none (a Khmer cluster is never cut apart; the stamp shows its flower instead). */
export function initials(names: Names): [string, string] | null {
  const pair = [names.groomEn, names.brideEn].map((n) => n.charAt(0).toUpperCase());
  return pair.every((c) => /^\p{Script=Latin}$/u.test(c)) ? [pair[0], pair[1]] : null;
}

/** The two looks a button has in this design: ink (the one strong action of its chapter) and paper. */
export const BUTTON = {
  ink: "flex min-h-13 cursor-pointer items-center justify-center gap-2.5 rounded-[4px] bg-[#294B6B] px-6 text-[15.5px] font-semibold text-[#FBF8F1] no-underline transition-colors hover:bg-[#20364C] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#294B6B]",
  paper: "flex min-h-12 cursor-pointer items-center justify-center gap-2.5 rounded-[4px] border border-[#426587] bg-[#FBF8F1] px-6 text-[15px] font-semibold text-[#294B6B] no-underline transition-colors hover:bg-[#EAF0F4] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#294B6B]",
};
