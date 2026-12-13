import type { DoorsSpec } from "../types";
import { DoorArch, PAVILION_SEAL } from "./art";
import { DoorsCanopy } from "./DoorsCanopy";

/** Blush Pavilion: ivory doors with gold arches under a blossom canopy, and a gold seal. */
export const pavilionDoors: DoorsSpec = {
  panelBg: (side) => `linear-gradient(${side === "left" ? 90 : 270}deg, #F9E9E4 0%, #FFF8F3 85%, #F3DCD5 100%)`,
  Panel: ({ side }) => <DoorArch className={side === "left" ? "absolute inset-0 size-full" : "absolute inset-0 size-full -scale-x-100"} />,
  Overlay: DoorsCanopy,
  seal: () => ({ background: PAVILION_SEAL, borderColor: "rgba(255,255,255,0.35)", ink: "var(--color-maroon-dark)" }),
};
