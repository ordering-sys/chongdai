import type { DoorsSpec } from "../types";
import { GildedFrame } from "./art";

/** Gilded Card: doors swing open on hinges (3D), each with a square double rule and flourish; a navy seal. */
export const gildedCardDoors: DoorsSpec = {
  hinged: true,
  Panel: ({ side, accent }) => (
    <span className={side === "left" ? "absolute inset-y-1 right-0 left-1" : "absolute inset-y-1 right-1 left-0"}>
      <GildedFrame color={accent} />
    </span>
  ),
  seal: ({ fg, accent }) => ({ background: fg, borderColor: accent, ink: accent }),
};
