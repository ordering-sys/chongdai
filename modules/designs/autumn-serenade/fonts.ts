import { EB_Garamond } from "next/font/google";

/**
 * A concert programme's serif for English headings, names and numerals. Not preloaded, so
 * other invitations never fetch it. It has no Khmer: Khmer lines keep Moul and Kantumruy Pro.
 */
const garamond = EB_Garamond({ subsets: ["latin"], style: ["normal", "italic"], display: "swap", preload: false });

export const serif = { family: garamond.style.fontFamily, className: garamond.className };
