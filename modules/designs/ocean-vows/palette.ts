/**
 * Ocean Vows' colours and artwork paths. Mostly pearl white and sea mist, lagoon
 * teal for ink and accents, champagne used sparingly, and a sunset peach that
 * warms the page toward the end.
 */
export const OV = {
  pearl: "#FCFBF7",
  shell: "#F7F2E9",
  sand: "#E9DDCA",
  mist: "#E5F2F0",
  seafoam: "#C4E3DF",
  aqua: "#9FD2CF",
  turquoise: "#4FABA9",
  lagoon: "#247C80",
  /** Lagoon for small text: 5.8 : 1 on mist, where plain lagoon falls under 4.5 : 1. */
  lagoonInk: "#1D6669",
  deep: "#123F4B",
  marine: "#102F3C",
  champagne: "#B8A078",
  /** Champagne dark enough for small text on pearl (4.6 : 1). */
  champagneInk: "#86704A",
  /** Champagne for the initials on nacre (6 : 1). */
  champagneDeep: "#6F5A36",
  peach: "#EAB69D",
} as const;

const DIR = "/templates/ocean-vows";

/** Every image the design uses (public/templates/ocean-vows/). */
export const ART = {
  ocean: { 720: `${DIR}/ocean-720.webp`, 1080: `${DIR}/ocean-1080.webp`, 1440: `${DIR}/ocean-1440.webp` },
  sunset: { 720: `${DIR}/sunset-720.webp`, 1080: `${DIR}/sunset-1080.webp`, 1440: `${DIR}/sunset-1440.webp` },
  /** True wide views of the two shores, for the page around the column. */
  oceanWide: `${DIR}/ocean-wide.webp`,
  sunsetWide: `${DIR}/sunset-wide.webp`,
  hibiscus: `${DIR}/hibiscus.webp`,
  hibiscusSmall: `${DIR}/hibiscus-360.webp`,
  /** A second bloom, seen from its side, with the long column of stamens. */
  hibiscusSide: `${DIR}/hibiscus-side.webp`,
  silk: `${DIR}/silk.webp`,
  arch: `${DIR}/arch.webp`,
  strand: `${DIR}/strand.webp`,
  ring: `${DIR}/ring.webp`,
  seal: `${DIR}/seal.webp`,
  shell: `${DIR}/shell.webp`,
  pearl: `${DIR}/pearl.webp`,
  /** The wave and the wet sand it leaves: one edge, two pictures of the same shape. */
  foam: `${DIR}/foam.webp`,
  wetSand: `${DIR}/wet-sand.webp`,
  petals: [`${DIR}/petal-1.webp`, `${DIR}/petal-2.webp`, `${DIR}/petal-3.webp`],
} as const;

/** A responsive srcset for one of the 9 : 16 photographs. */
export const srcSet = (set: { 720: string; 1080: string; 1440: string }) => `${set[720]} 720w, ${set[1080]} 1080w, ${set[1440]} 1440w`;

/** The scene's ease: long and soft, like a wave settling. */
export const TIDE = [0.22, 0.8, 0.2, 1] as const;

/**
 * Font size for names set large in Playfair Display: the design's own `size`,
 * made smaller only when one word of `text` is too long to fit across `room`
 * (a CSS width; Playfair averages under 0.58 em a letter), so a very long name
 * never runs off a narrow phone. Usual names keep the full size; it never goes
 * below `floor` px, where the word wraps instead.
 */
export function fitWords(size: string, text: string, room = "min(100vw, 480px) - 48px", floor = 20) {
  const longest = Math.max(1, ...text.split(/\s+/).map((w) => w.length));
  return `max(${floor}px, min(${size}, calc((${room}) / ${(longest * 0.58).toFixed(2)})))`;
}
