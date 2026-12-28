import type { DoorsSpec } from "../types";
import { GoldenLotusFront } from "./DoorsFront";

/**
 * "The Folded Bud": one closed lotus in the morning light, over the page (./DoorsFront). There
 * are no two panels to part, so those stay empty (Doors.css). `opening` is the time line in
 * Doors.css: change both together.
 */
export const goldenLotusDoors: DoorsSpec = {
  opening: { start: 0.35, end: 1, total: 2.2 },
  panelBg: () => "transparent",
  Panel: () => null,
  Content: GoldenLotusFront,
};
