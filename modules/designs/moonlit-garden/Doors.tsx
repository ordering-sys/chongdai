import type { DoorsSpec } from "../types";
import { WaitingLight } from "./Cue";

/**
 * Moonlit Garden has no doors to see: they are clear, and the light waiting over
 * the pond is part of the page's own first section (./Hero). Everything that moves
 * is in opening.css; the doors stay until it has finished, or the guest skips it.
 */
export const moonlitGardenDoors: DoorsSpec = {
  opening: { start: 0, end: 2.6, total: 2.65 },
  panelBg: () => "transparent",
  Panel: () => null,
  Content: WaitingLight,
};
