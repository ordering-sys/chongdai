import type { DoorsSpec } from "../types";
import { PAVILION_GRAIN, PAVILION_SEAL } from "./art";
import { PavilionDoorPanel } from "./DoorPanel";
import { PavilionDoorsContent } from "./DoorsContent";
import { DoorsCanopy } from "./DoorsCanopy";
import { playPavilionSound } from "./openingSound";

/**
 * Blush Pavilion: carved ivory doors in a silk-grain lacquer with gold bevelled
 * arches, hinged so they swing open into the page in 3D, the painting's cherry
 * boughs over them, and a gold seal.
 */
export const pavilionDoors: DoorsSpec = {
  hinged: true,
  opening: { start: 0.42, end: 2.65, total: 3, sound: playPavilionSound },
  // Lacquer: lit towards the middle of each door, shaded at the hinge and the seam, and under the lintel.
  panelBg: (side) =>
    [
      PAVILION_GRAIN,
      "linear-gradient(180deg, rgba(126,44,65,0.09) 0%, rgba(126,44,65,0) 22%)",
      // A soft shadow pooling at the foot of the doors.
      "linear-gradient(0deg, rgba(126,44,65,0.14) 0%, rgba(126,44,65,0) 9%)",
      `linear-gradient(${side === "left" ? 90 : 270}deg, #EFD8CF 0%, #FBEEE8 14%, #FFF9F4 52%, #FBEDE6 86%, #E8CBC1 100%)`,
    ].join(", "),
  Panel: PavilionDoorPanel,
  Overlay: DoorsCanopy,
  Content: PavilionDoorsContent,
  seal: () => ({
    background: PAVILION_SEAL,
    borderColor: "rgba(255,255,255,0.35)",
    ink: "var(--color-pv-rose-dark)",
    shadow: "0 10px 24px -8px rgba(126,44,65,0.45), inset 0 2px 3px rgba(255,248,220,0.6), inset 0 -3px 6px rgba(110,80,20,0.35)",
  }),
};
