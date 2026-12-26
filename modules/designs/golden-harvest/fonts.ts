import { Rosarivo } from "next/font/google";

/**
 * A warm old-style letter with soft, slightly bent serifs, as from a hand press, for English
 * names, headings and figures (SIL Open Font License). Not preloaded, so other invitations
 * never fetch it. It has no Khmer: Khmer lines keep Moul (titles, names) and Kantumruy Pro.
 */
const rosarivo = Rosarivo({ subsets: ["latin"], weight: "400", display: "swap", preload: false });

export const serif = { family: rosarivo.style.fontFamily, className: rosarivo.className };
