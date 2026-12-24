import { Bellefair } from "next/font/google";

/**
 * A light, restrained book serif, like the lettering stamped inside a jeweller's case, for
 * English names, headings and numerals. Not preloaded, so other invitations never fetch it.
 * It has no Khmer: Khmer lines keep Moul (titles, names) and Kantumruy Pro.
 */
const bellefair = Bellefair({ subsets: ["latin"], weight: "400", display: "swap", preload: false });

export const serif = { family: bellefair.style.fontFamily, className: bellefair.className };
