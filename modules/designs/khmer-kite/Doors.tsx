import type { DoorsSpec } from "../types";
import { BeforeTheWind } from "./Cue";
import { TOTAL } from "./opening";

/**
 * "The Wind Arrives": nothing parts here. The shared doors stay clear, and carry only the words
 * and the tap; what is seen through them is the page's own first scene, with both kites waiting
 * at its lower edge. How they fly is in heroFilm.ts.
 */
export const khmerKiteDoors: DoorsSpec = {
  opening: { start: 0, end: TOTAL - 0.4, total: TOTAL },
  panelBg: () => "transparent",
  Panel: () => null,
  Content: BeforeTheWind,
};
