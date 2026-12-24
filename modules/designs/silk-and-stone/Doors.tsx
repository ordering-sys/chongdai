import type { DoorsSpec } from "../types";
import { WaitingWalls } from "./Cue";
import { DoorWall, WallsOverlay } from "./Walls";

/**
 * "The Sliding Walls": the shared sliding doors, dressed as two halves of one marble
 * slab. They start to move at 0.65 s and are in the jambs at 1.65 s; what happens before,
 * behind and after them is timed to these numbers in scene.css. The clear panel
 * background lets the page's own courtyard show as soon as they part.
 */
export const silkAndStoneDoors: DoorsSpec = {
  opening: { start: 0.65, end: 1.65, total: 2.34 },
  panelBg: () => "transparent",
  Panel: DoorWall,
  Overlay: WallsOverlay,
  Content: WaitingWalls,
};
