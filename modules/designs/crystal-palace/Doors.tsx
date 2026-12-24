import type { DoorsSpec } from "../types";
import { WaitingPendant } from "./Cue";

/**
 * Crystal Palace has no doors to see: they are clear, and the pendant waiting in
 * the hall is part of the page's own first section (./Hero). Everything that moves
 * is in opening.css; the doors stay until it has finished, or the guest skips it.
 */
export const crystalPalaceDoors: DoorsSpec = {
  opening: { start: 0, end: 2.7, total: 2.76 },
  panelBg: () => "transparent",
  Panel: () => null,
  Content: WaitingPendant,
};
