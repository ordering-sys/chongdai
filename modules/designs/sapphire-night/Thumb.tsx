import type { ThumbSpec } from "../types";
import { SAPPHIRE } from "./art";

/** Sapphire Night: a moonlit night sky with sapphire light (as SapphireSky in ./art). */
export const sapphireNightThumb: ThumbSpec = {
  frameStyle: {
    backgroundImage: [
      "radial-gradient(70% 45% at 50% 0%, rgba(255,240,205,0.16), transparent 75%)",
      "radial-gradient(60% 40% at 15% 40%, rgba(47,93,168,0.34), transparent)",
      "radial-gradient(55% 40% at 85% 75%, rgba(75,61,143,0.26), transparent)",
      `linear-gradient(180deg, #16305A 0%, ${SAPPHIRE.navy} 30%, #08122A 100%)`,
    ].join(", "),
  },
};
