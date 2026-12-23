/**
 * Orchid Mist's colours, artwork and motion. Porcelain and orchid white carry
 * the page like morning light through glass, botanical greens the garden and
 * the actions, champagne only as metal (the arch, fine rules). Small text uses
 * the `*Ink` shades, checked for 4.5 : 1 on every light ground.
 */
export const OM = {
  porcelain: "#FCFCF8",
  orchid: "#F8F7F2",
  mist: "#E7EEEA",
  eucalyptus: "#D7E3D9",
  sage: "#91AB92",
  botanical: "#4E715D",
  forest: "#244936",
  ink: "#1C352B",
  champagne: "#B99D70",
  pearl: "#E2D1AD",
  /** Champagne dark enough for small text on orchid white. */
  champagneInk: "#76603A",
} as const;

const DIR = "/templates/orchid-mist";

/** Every image the design uses (public/templates/orchid-mist/, sources in ./README.md). */
export const ART = {
  /** The conservatory walk in morning mist, 9 : 16. */
  conservatory: { 360: `${DIR}/conservatory-360.webp`, 720: `${DIR}/conservatory-720.webp`, 1080: `${DIR}/conservatory-1080.webp`, 1440: `${DIR}/conservatory-1440.webp` },
  /** The same view at golden hour, from the same camera position. */
  evening: { 720: `${DIR}/evening-720.webp`, 1080: `${DIR}/evening-1080.webp`, 1440: `${DIR}/evening-1440.webp` },
  /** The two leaves of the wrought-iron gate, 600 × 2160, transparent between the bars. */
  gate: { left: `${DIR}/gate-left.webp`, right: `${DIR}/gate-right.webp` },
  /** Champagne glasshouse arch, 900 × 1377, open in the middle. */
  arch: `${DIR}/portrait-arch.webp`,
  archSmall: `${DIR}/portrait-arch-360.webp`,
  /** White moth orchids (Phalaenopsis), cut from photographs. */
  cascadeMid: `${DIR}/orchid-cascade-600.webp`,
  cascadeSmall: `${DIR}/orchid-cascade-320.webp`,
  cluster: `${DIR}/orchid-cluster.webp`,
  bloom: `${DIR}/orchid-bloom.webp`,
  bud: `${DIR}/orchid-bud.webp`,
  petals: [`${DIR}/petal-1.webp`, `${DIR}/petal-2.webp`, `${DIR}/petal-3.webp`],
  /** Eucalyptus sprigs. */
  sprigA: `${DIR}/eucalyptus-a.webp`,
  sprigB: `${DIR}/eucalyptus-b.webp`,
  /** An open wreath of orchids and eucalyptus round a fine champagne ring, 760 × 760. */
  wreath: `${DIR}/date-wreath.webp`,
  leafShadow: `${DIR}/leaf-shadow.webp`,
  seal: `${DIR}/wax-seal.webp`,
  /** Half of a sage silk sash; its outer end is on the left. */
  sash: `${DIR}/silk-sash.webp`,
  paper: `${DIR}/cotton-paper.webp`,
  mist: `${DIR}/mist.webp`,
} as const;

export const conservatorySrcSet = `${ART.conservatory[720]} 720w, ${ART.conservatory[1080]} 1080w, ${ART.conservatory[1440]} 1440w`;
export const eveningSrcSet = `${ART.evening[720]} 720w, ${ART.evening[1080]} 1080w, ${ART.evening[1440]} 1440w`;

/** The design's ease: quick to answer, long to settle, like silk coming to rest. */
export const DRIFT = [0.22, 0.61, 0.2, 1] as const;

/**
 * Font size for names set large in Playfair Display: the design's `size`, made
 * smaller only when one word of `text` would not fit across `room` (a CSS width,
 * by default the page's own column less its margins;
 * Playfair averages under 0.58 em a letter), so a long name never runs off a
 * narrow phone. Never below `floor` px, where the word wraps instead.
 */
export function fitWords(size: string, text: string, room = "100cqw - 56px", floor = 20) {
  const longest = Math.max(1, ...text.split(/\s+/).map((w) => w.length));
  return `max(${floor}px, min(${size}, calc((${room}) / ${(longest * 0.58).toFixed(2)})))`;
}

/** Last word of a name ("Sok Dara" → "Dara"). */
export const lastName = (s: string) => s.trim().split(/\s+/).at(-1) || s;
