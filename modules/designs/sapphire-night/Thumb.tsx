import type { ThumbSpec } from "../types";
import { SAPPHIRE } from "./art";

/** Sapphire Night: deep navy over the Khmer flower pattern. */
export const sapphireNightThumb: ThumbSpec = {
  frameStyle: {
    backgroundImage: `linear-gradient(rgba(14,31,58,0.88), rgba(14,31,58,0.88)), url(${SAPPHIRE.art("pattern")})`,
    backgroundSize: "auto, 60px auto",
  },
};
