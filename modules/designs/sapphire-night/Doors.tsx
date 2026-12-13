/* eslint-disable @next/next/no-img-element -- static ornament */
import type { DoorsSpec } from "../types";
import { SAPPHIRE } from "./art";
import { SapphireDoorsGlow } from "./DoorsGlow";

/**
 * Sapphire Night's doors: navy over the Khmer flower pattern, a gold double rule,
 * and the gold crown from the cover split across the seam, so it parts as they
 * open. A gold seal with navy initials; a glow and rising specks behind it.
 */
export const sapphireNightDoors: DoorsSpec = {
  panelBg: () =>
    `linear-gradient(rgba(14,31,58,0.86), rgba(14,31,58,0.86)), url(${SAPPHIRE.art("pattern")}) 0 0 / 220px auto, ${SAPPHIRE.navy}`,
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
      {/* Half of the gold crown on each door, centred on the seam. */}
      <img
        src={SAPPHIRE.art("cover-top")} alt="" draggable={false}
        className="pointer-events-none absolute top-6 w-[150%] max-w-none select-none"
        style={side === "left" ? { right: "-75%" } : { left: "-75%" }}
      />
    </span>
  ),
  Overlay: SapphireDoorsGlow,
  seal: ({ accent }) => ({ background: `radial-gradient(circle at 35% 30%, #F5DFA0 0%, ${accent} 55%, #8A6A1F 100%)`, borderColor: "rgba(232,200,114,0.55)", ink: SAPPHIRE.navy }),
};
