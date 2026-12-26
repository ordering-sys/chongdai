import type { DoorsSpec } from "../types";
import { WaitingForSun } from "./Cue";

/**
 * "The Sun Comes Up": nothing parts here. The shared doors stay clear, and carry only the
 * guest's greeting and the tap; what is seen through them is the page's own first scene.
 * `total` is the end of the time line in scene.css: change both together.
 */
export const goldenHarvestDoors: DoorsSpec = {
  opening: { start: 0, end: 2.3, total: 2.7 },
  panelBg: () => "transparent",
  Panel: () => null,
  Content: WaitingForSun,
};
