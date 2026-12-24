import type { DoorsSpec } from "../types";
import { WaitingCase } from "./Cue";

/**
 * "The Jewellery Box". The lid that turns is the page's own (Hero.tsx, case.css), so the
 * shared doors are left clear and only carry the words. `total` is the end of the time line
 * in case.css: change both together.
 */
export const pearlSonataDoors: DoorsSpec = {
  opening: { start: 0.25, end: 1.2, total: 2.5 },
  panelBg: () => "transparent",
  Panel: () => null,
  Content: WaitingCase,
};
