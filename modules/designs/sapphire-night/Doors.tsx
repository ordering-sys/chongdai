import type { DoorsSpec } from "../types";
import { SAPPHIRE } from "./art";
import { SapphireDoorsGlow } from "./DoorsGlow";

/**
 * Sapphire Night's doors: navy over the Khmer flower pattern and a gold double
 * rule. A gold-framed navy plaque holds the seal (see DoorsGlow).
 */
export const sapphireNightDoors: DoorsSpec = {
  panelBg: () =>
    `linear-gradient(rgba(15,34,66,0.92), rgba(12,27,52,0.94)), url(${SAPPHIRE.art("pattern")}) 0 0 / 220px auto, ${SAPPHIRE.navy}`,
  Panel: ({ side, accent }) => (
    <span className="absolute inset-0 overflow-hidden">
      <span
        className={side === "left" ? "absolute inset-y-4 right-2 left-4 rounded-l-card border" : "absolute inset-y-4 right-4 left-2 rounded-r-card border"}
        style={{ borderColor: accent }}
      />
      <span
        className={side === "left" ? "absolute inset-y-6 right-3.5 left-6 rounded-l-lg border opacity-50" : "absolute inset-y-6 right-6 left-3.5 rounded-r-lg border opacity-50"}
        style={{ borderColor: accent }}
      />
      {/* Each door is darker at its outer edge and where the two meet, so they read as two solid leaves. */}
      <span
        className="absolute inset-0"
        style={{ background: `linear-gradient(${side === "left" ? 90 : 270}deg, rgba(4,10,22,0.5), transparent 40%, transparent 88%, rgba(4,10,22,0.45))` }}
      />
    </span>
  ),
  Overlay: SapphireDoorsGlow,
  // A struck gold coin: a bright bevelled rim, then a sunken face.
  seal: () => ({
    background: "radial-gradient(circle at 34% 26%, #FBEBBB 0%, #E2BF66 38%, #C2963C 72%, #A0752A 100%)",
    borderColor: "#EBCB7C",
    ink: "#3A2608",
    shadow: "0 1px 0 #FFF3CF inset, 0 0 0 1px #8A6420, 0 0 0 2px rgba(90,60,12,0.55) inset, 0 8px 18px rgba(0,0,0,0.5)",
  }),
};
