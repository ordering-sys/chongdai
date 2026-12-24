import type { DoorsSpec } from "../types";
import { WaitingStars } from "./Cue";
import { OPENING } from "./orbit";

/**
 * Celestial Love has no doors to see: they are clear, and the two stars waiting on their
 * orbits are part of the page's own first section (./Hero). Everything that moves is in
 * opening.css; the doors stay until it has finished, or the guest skips it.
 */
export const celestialLoveDoors: DoorsSpec = {
  opening: { start: 0, end: OPENING, total: OPENING + 0.06 },
  panelBg: () => "transparent",
  Panel: () => null,
  Content: WaitingStars,
};
