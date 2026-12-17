import type { DoorsSpec } from "../types";
import { SAPPHIRE, STAR_DUST, STAR_DUST_SIZE } from "./art";
import { SapphireDoorsGlow } from "./DoorsGlow";

/**
 * Sapphire Night's doors: the page's moonlit night sky (as SapphireSky in ./art),
 * spread across both leaves so it reads as one sky split down the middle, and a
 * gold double rule. A gold-framed navy plaque holds the seal (see DoorsGlow).
 */
export const sapphireNightDoors: DoorsSpec = {
  panelBg: () => `linear-gradient(180deg, #16305A 0%, ${SAPPHIRE.navy} 40%, #08122A 100%)`,
  Panel: ({ side, accent }) => (
    <span className="absolute inset-0 overflow-hidden">
      {/* One sky across both doors: each leaf draws its half, mirrored at the seam. */}
      <span
        className="absolute inset-0"
        style={{
          background: [
            `radial-gradient(90% 38% at ${side === "left" ? "100%" : "0%"} 0%, rgba(255,240,205,0.2), rgba(232,200,114,0.06) 50%, transparent 80%)`,
            `radial-gradient(85% 32% at ${side === "left" ? "25%" : "80%"} ${side === "left" ? "30%" : "62%"}, rgba(47,93,168,0.5), transparent 72%)`,
            `radial-gradient(80% 30% at ${side === "left" ? "70%" : "30%"} ${side === "left" ? "82%" : "20%"}, rgba(75,61,143,0.38), transparent 72%)`,
            `radial-gradient(130% 30% at ${side === "left" ? "100%" : "0%"} 100%, rgba(232,200,114,0.12), rgba(31,111,139,0.2) 45%, transparent 80%)`,
          ].join(", "),
        }}
      />
      <span className="absolute inset-0 opacity-70" style={{ backgroundImage: STAR_DUST, backgroundSize: STAR_DUST_SIZE }} />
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
