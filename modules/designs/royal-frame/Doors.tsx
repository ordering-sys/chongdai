import type { DoorsSpec } from "../types";
import { RoyalFrameFront } from "./DoorsFront";

/**
 * "The Lacquer Doors": two leaves with brass fittings, over the page (./DoorsFront). The leaves
 * are drawn there, with everything that is fixed to them, so the shared panels stay empty.
 * `opening` is the time line in Doors.css: change both together.
 */
export const royalFrameDoors: DoorsSpec = {
  opening: { start: 0.75, end: 1.85, total: 2.25 },
  panelBg: () => "transparent",
  Panel: () => null,
  Content: RoyalFrameFront,
};
