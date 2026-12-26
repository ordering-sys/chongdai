import type { DoorsSpec } from "../types";
import { AtThePool } from "./Cue";

/**
 * "The Underwater Kingdom": nothing parts here. The shared doors stay clear, and carry only the
 * greeting and the tap; what is seen through them is the page's own first scene, under the
 * water. `total` is the end of the time line in scene.css: change both together.
 */
export const neangNeakDoors: DoorsSpec = {
  opening: { start: 0, end: 4.6, total: 5 },
  panelBg: () => "transparent",
  Panel: () => null,
  Content: AtThePool,
};
