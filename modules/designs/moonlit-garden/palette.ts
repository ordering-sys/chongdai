/**
 * Moonlit Garden's colours, artwork and small measuring helpers. Indigo night,
 * pearl paper, moon silver and wisteria. Amber belongs to the fireflies, the
 * path's small lanterns and the "reply sent" lantern, and to nothing else.
 */
export const MG = {
  midnight: "#181629",
  indigo: "#272342",
  pond: "#183739",
  violet: "#77649B",
  lilac: "#D6C9EC",
  silver: "#DDE5EE",
  pearl: "#F8F6FA",
  ink: "#282139",
  /** Quiet text on pearl (6.6 : 1). */
  dusk: "#5B4C7A",
  amber: "#F4CA76",
} as const;

const DIR = "/templates/moonlit-garden";
const srcSet = (name: string, widths: number[]) => widths.map((w) => `${DIR}/${name}-${w}.webp ${w}w`).join(", ");

/** Every image the design uses (public/templates/moonlit-garden/, sources in ./README.md). */
export const ART = {
  /** The pond at blue hour, 9 : 16. Its waterline is 56% of the way down (`--water` in opening.css). */
  pond: { src: `${DIR}/pond-720.webp`, srcSet: srcSet("pond", [480, 720, 1080]) },
  pondSmall: `${DIR}/pond-480.webp`,
  /** The same view later in the night, for the closing. */
  lastLight: { src: `${DIR}/last-light-720.webp`, srcSet: srcSet("last-light", [480, 720, 1080]) },
  /** The garden around the column on wide screens. */
  garden: `${DIR}/garden-1600.webp`,
  /** The far bank, its bridge and lantern. */
  bank: `${DIR}/bank-760.webp`,
  /** Lavender wisteria (Wisteria sinensis and floribunda), cut from photographs. */
  sprayLeft: { src: `${DIR}/spray-left-440.webp`, srcSet: srcSet("spray-left", [440, 760]) },
  sprayRight: { src: `${DIR}/spray-right-300.webp`, srcSet: srcSet("spray-right", [300, 600]) },
  branch: { src: `${DIR}/branch-240.webp`, srcSet: srcSet("branch", [240, 480]) },
  pressed: `${DIR}/pressed-320.webp`,
  petals: [`${DIR}/petal-1-64.webp`, `${DIR}/petal-2-64.webp`],
  /** An open crescent in engraved silver, on a square canvas: tips at 10% and 60% of its height. */
  crescent: { src: `${DIR}/crescent-440.webp`, srcSet: srcSet("crescent", [440, 880]) },
} as const;

/** The design's ease: something settling on still water. */
export const SETTLE = [0.22, 0.7, 0.2, 1] as const;

/**
 * Font size for names: `size`, made smaller only when one word of `text` would
 * not fit across `room` (a CSS width), and never below `floor` px, where the word
 * wraps instead. `em` is the face's average width per character.
 */
export function fitWords(size: string, text: string, room: string, floor = 20, em = 0.5) {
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

/** The three looks a button has: violet (the one strong action of its section), and outlines for paper and for the night. */
const button = "flex min-h-12 cursor-pointer items-center justify-center gap-2.5 rounded-full px-6 text-[15.5px] font-semibold no-underline transition-colors focus-visible:outline-2 focus-visible:outline-offset-3";
export const BUTTON = {
  violet: `${button} min-h-13 bg-[#5B4C7A] text-[#F8F6FA] hover:bg-[#4A3D66] focus-visible:outline-[#5B4C7A]`,
  paper: `${button} border border-[#77649B] text-[#282139] hover:bg-[#77649B]/10 focus-visible:outline-[#5B4C7A]`,
  night: `${button} border border-[#DDE5EE]/60 text-[#F8F6FA] hover:bg-white/8 focus-visible:outline-[#DDE5EE]`,
};
