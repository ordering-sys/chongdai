import type { DoorsSpec } from "../types";
import { GateContent, GateLeaf, GardenThreshold } from "./Gates";

/**
 * Orchid Mist's doors are the Secret Garden's gates (./Gates): two leaves of
 * open wrought iron on hinges (the shared doors' 3D swing). Their panels are
 * clear, so the conservatory seen between the bars is the real first chapter of
 * the page (./Hero): one continuous view, with no cut between cover and page.
 */
export const orchidMistDoors: DoorsSpec = {
  hinged: true,
  // The seal lifts and the ribbon slips (0–0.7 s), the leaves swing by 2 s, the mist clears and the couple appear by 3.3 s.
  opening: { start: 0.7, end: 2, total: 3.3 },
  panelBg: () => "transparent",
  Panel: GateLeaf,
  Overlay: GardenThreshold,
  Content: GateContent,
};
