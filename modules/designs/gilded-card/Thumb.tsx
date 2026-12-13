import type { ThumbSpec } from "../types";
import { GildedFrame } from "./art";

/** Gilded Card: square double rule with corner flourishes (instead of kbach corners). */
export const gildedCardThumb: ThumbSpec = {
  noKbachCorners: true,
  Decoration: ({ accent }) => <GildedFrame color={accent} tight />,
};
