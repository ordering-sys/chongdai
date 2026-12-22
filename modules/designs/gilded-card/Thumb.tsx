import type { ThumbSpec } from "../types";
import { GildedFrame } from "./art";

/** Gilded Card: the card's fine double rule with rumdul at two corners (instead of kbach corners). */
export const gildedCardThumb: ThumbSpec = {
  noKbachCorners: true,
  Decoration: ({ accent }) => <GildedFrame color={accent} />,
};
