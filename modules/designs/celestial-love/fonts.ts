import { Spectral } from "next/font/google";

/**
 * A quiet editorial serif with clear numerals, for English headings, names and numbers.
 * Not preloaded, so other invitations never fetch it. It has no Khmer: Khmer lines keep
 * Moul and Kantumruy Pro.
 */
const spectral = Spectral({ subsets: ["latin"], weight: ["300", "400"], style: ["normal", "italic"], display: "swap", preload: false });

export const serif = { family: spectral.style.fontFamily, className: spectral.className };
