import { Newsreader } from "next/font/google";

/**
 * A quiet editorial serif for English headings, names and numerals. Not
 * preloaded, so other invitations never fetch it. It has no Khmer: Khmer lines
 * keep Moul and Kantumruy Pro.
 */
export const serif = Newsreader({ subsets: ["latin"], weight: ["300", "400"], style: ["normal", "italic"], display: "swap", preload: false, variable: "--mg-serif" });
