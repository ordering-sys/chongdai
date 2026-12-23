/**
 * Khmer Heritage's colours, artwork and motion. Warm parchment and silk cream
 * carry most of the page, royal emerald and jade the ceremony, carved teak the
 * architecture, antique gold used as a material (never as a glow), and a little
 * traditional red. Small text uses the `*Ink` shades, checked for 4.5 : 1.
 */
export const KH = {
  emerald: "#123F35",
  jade: "#174E40",
  antique: "#285947",
  forest: "#102E27",
  burgundy: "#651F2B",
  red: "#842D32",
  rosewood: "#43251B",
  teak: "#704630",
  /** The carved panels' sunken ground (sampled from kbach-panel.webp), so a panel can extend it seamlessly. */
  carving: "#231108",
  gold: "#B49351",
  champagne: "#D2B477",
  softGold: "#E5D09A",
  /** Gold dark enough for small text on parchment (5.1 : 1). */
  goldInk: "#7D5F27",
  parchment: "#F7EEDB",
  silk: "#FBF6E9",
  stone: "#CBB997",
  ink: "#30251C",
} as const;

const DIR = "/templates/khmer-heritage";

/** Every image the design uses (public/templates/khmer-heritage/, sources in ./README.md). */
export const ART = {
  /** Golden shower (Cassia fistula) spray, cut from a photograph: 1080 × 1013 and 540 × 506. */
  spray: `${DIR}/cassia-spray.webp`,
  spraySmall: `${DIR}/cassia-spray-540.webp`,
  petals: [`${DIR}/petal-1.webp`, `${DIR}/petal-2.webp`, `${DIR}/petal-3.webp`],
  /** Carved kbach chan-flower panel in teak with gold leaf, 560 × 982. */
  panel: `${DIR}/kbach-panel.webp`,
  /** The same carving gilded, cut to its lozenge, 400 × 702. */
  crest: `${DIR}/kbach-crest.webp`,
  /** Its central flower as a round gilded rosette, 420 × 420. */
  rosette: `${DIR}/kbach-rosette.webp`,
  /** Dark oiled teak grain, 820 × 1362. */
  teak: `${DIR}/teak.webp`,
  /** A sugar palm over the paddies at golden hour, 2 : 3. */
  sunset: { 720: `${DIR}/sunset-720.webp`, 1080: `${DIR}/sunset-1080.webp`, 1440: `${DIR}/sunset-1440.webp` },
} as const;

export const sunsetSrcSet = `${ART.sunset[720]} 720w, ${ART.sunset[1080]} 1080w, ${ART.sunset[1440]} 1440w`;

/** The design's ease: unhurried and dignified, a heavy door settling. */
export const GRACE = [0.33, 0, 0.15, 1] as const;

/**
 * Font size for names set large in Playfair Display: the design's `size`, made
 * smaller only when one word of `text` would not fit across `room` (a CSS width;
 * Playfair averages under 0.58 em a letter), so a long name never runs off a
 * narrow phone. Never below `floor` px, where the word wraps instead.
 */
export function fitWords(size: string, text: string, room = "min(100vw, 480px) - 56px", floor = 20) {
  const longest = Math.max(1, ...text.split(/\s+/).map((w) => w.length));
  return `max(${floor}px, min(${size}, calc((${room}) / ${(longest * 0.58).toFixed(2)})))`;
}

/** Last word of a name ("Sok Dara" → "Dara"). */
export const lastName = (s: string) => s.trim().split(/\s+/).at(-1) || s;

/** The couple's initials for the seal and monograms ("D&S"). */
export const initials = (groomEn: string, brideEn: string) =>
  `${(lastName(groomEn) || "·").charAt(0).toUpperCase()}&${(lastName(brideEn) || "·").charAt(0).toUpperCase()}`;
