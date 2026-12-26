import { Ovo } from "next/font/google";

/**
 * A light, round and open book serif for English names, headings and figures (SIL Open Font
 * License). Not preloaded, so other invitations never fetch it. It has no Khmer: Khmer lines
 * keep Moul (titles, names) and Kantumruy Pro.
 */
const ovo = Ovo({ subsets: ["latin"], weight: "400", display: "swap", preload: false });

export const serif = { family: ovo.style.fontFamily, className: ovo.className };
