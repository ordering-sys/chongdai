import { Bodoni_Moda } from "next/font/google";

/**
 * An engraver's serif for English headings, names and numerals. Not preloaded, so
 * other invitations never fetch it. It has no Khmer: Khmer lines keep Moul and Kantumruy Pro.
 */
const bodoni = Bodoni_Moda({ subsets: ["latin"], axes: ["opsz"], style: ["normal", "italic"], display: "swap", preload: false });

/** `cp-serif` (theme.css) sets its optical size: the thin strokes of the large cuts disappear on a phone in daylight. */
export const serif = { family: bodoni.style.fontFamily, className: `${bodoni.className} cp-serif` };
