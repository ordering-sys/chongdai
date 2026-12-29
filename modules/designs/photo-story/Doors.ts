import type { DoorsSpec } from "../types";
import { GardenGate } from "./Gate";

/** The Garden Gate is drawn whole in ./Gate, so the shared panels stay empty. `opening` is the time line in Gate.css: change both together. */
export const photoStoryDoors: DoorsSpec = {
  opening: { start: 0.8, end: 1.9, total: 2.4 },
  panelBg: () => "transparent",
  Panel: () => null,
  Content: GardenGate,
};
