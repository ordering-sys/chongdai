import type { DoorsSpec } from "../types";
import { WaitingSeal } from "./Cue";
import { PanelsOverlay } from "./Overlay";
import { JadePanel } from "./Panels";

/**
 * "The Jade Seal": two halves of one slab that slide apart, under the seal that holds them.
 * `total` is the end of the time line in scene.css: change both together.
 */
export const emeraldDynastyDoors: DoorsSpec = {
  opening: { start: 0.7, end: 1.65, total: 2.7 },
  panelBg: () => "transparent",
  Panel: JadePanel,
  Overlay: PanelsOverlay,
  Content: WaitingSeal,
};
