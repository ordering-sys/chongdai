import { Libre_Caslon_Display } from "next/font/google";

/**
 * A Caslon cut for large sizes, with the sharp serifs of lettering engraved in stone and plain
 * lining numerals, for English names, headings and figures. Not preloaded, so other
 * invitations never fetch it. It has no Khmer: Khmer lines keep Moul (titles, names) and
 * Kantumruy Pro.
 */
const caslon = Libre_Caslon_Display({ subsets: ["latin"], weight: "400", display: "swap", preload: false });

export const serif = { family: caslon.style.fontFamily, className: caslon.className };
