import { Sorts_Mill_Goudy } from "next/font/google";

/**
 * A revival of Goudy's Old Style, quiet and a little warm like type printed on soft paper, for
 * English names, headings and figures. Not preloaded, so other invitations never fetch it. It
 * has no Khmer: Khmer lines keep Moul (titles, names) and Kantumruy Pro.
 */
const goudy = Sorts_Mill_Goudy({ subsets: ["latin"], weight: "400", display: "swap", preload: false });

export const serif = { family: goudy.style.fontFamily, className: goudy.className };
