import { Pinyon_Script } from "next/font/google";

/**
 * The couple's hand: a pointed-pen script for English names and signatures only,
 * never for sentences. Not preloaded, so other invitations never fetch it.
 */
export const script = Pinyon_Script({ subsets: ["latin"], weight: "400", display: "swap", preload: false });
