import { Gilda_Display } from "next/font/google";

/**
 * A calm old-style serif, like the lettering on a country house, for English names,
 * headings and numerals. Not preloaded, so other invitations never fetch it. It has no
 * Khmer: Khmer lines keep Moul (titles, names) and Kantumruy Pro.
 */
const gilda = Gilda_Display({ subsets: ["latin"], weight: "400", display: "swap", preload: false });

export const serif = { family: gilda.style.fontFamily, className: gilda.className };
