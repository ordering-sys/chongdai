import { Forum } from "next/font/google";

/**
 * A light Roman capital with small, clear serifs, like letters cut in a stone lintel, for
 * English names, headings and figures (SIL Open Font License). Not preloaded, so other
 * invitations never fetch it. It has no Khmer: Khmer lines keep Moul (titles, names) and
 * Kantumruy Pro.
 */
const forum = Forum({ subsets: ["latin"], weight: "400", display: "swap", preload: false });

export const serif = { family: forum.style.fontFamily, className: forum.className };
