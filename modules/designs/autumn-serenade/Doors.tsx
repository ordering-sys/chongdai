import type { DoorsSpec } from "../types";
import { WaitingLeaves } from "./Cue";

/**
 * Autumn Serenade has no doors to see: they are clear, and the leaves waiting on the
 * portrait's glass are part of the page's own first section (./Hero). Everything that
 * moves is in opening.css; the doors stay until it has finished, or the guest skips it.
 */
export const autumnSerenadeDoors: DoorsSpec = {
  opening: { start: 0, end: 2.5, total: 2.56 },
  panelBg: () => "transparent",
  Panel: () => null,
  Content: WaitingLeaves,
};
