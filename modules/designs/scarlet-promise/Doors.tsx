import type { DoorsSpec } from "../types";
import { WaitingScroll } from "./Cue";

/** The shared doors are clear glass here: what is behind them is the scroll itself, tied. */
const Clear = () => null;

/**
 * "The Red Silk Scroll": the cord is untied, the lower roller comes down and the silk unrolls
 * over the round gate and the couple. `total` is the end of the time line in scene.css:
 * change both together.
 */
export const scarletPromiseDoors: DoorsSpec = {
  opening: { start: 0.3, end: 1.65, total: 2.65 },
  panelBg: () => "transparent",
  Panel: Clear,
  Content: WaitingScroll,
};
