import { Marcellus } from "next/font/google";

/**
 * A restrained serif with the proportions of letters cut in stone, for English names,
 * headings and numerals. Not preloaded, so other invitations never fetch it. It has no
 * Khmer: Khmer lines keep Moul (titles, names) and Kantumruy Pro.
 */
const marcellus = Marcellus({ subsets: ["latin"], weight: "400", display: "swap", preload: false });

export const serif = { family: marcellus.style.fontFamily, className: marcellus.className };
