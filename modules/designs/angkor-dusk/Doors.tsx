import type { DoorsSpec } from "../types";
import { AngkorPhoto, DUSK, DUSK_DUST } from "./art";

/**
 * Angkor Dusk's doors: a dusk sky across both leaves and, along the bottom, the
 * photograph of Angkor Wat mirrored in its moat, so the temple splits in two at
 * the seam as the doors open. A gold double rule, and a gold seal with plum initials.
 */
export const angkorDuskDoors: DoorsSpec = {
  panelBg: () => "linear-gradient(180deg, #1C1230 0%, #2E2150 30%, #4A3A78 55%, #6E5A9C 70%, #8C6FA8 100%)",
  Panel: ({ side, accent }) => (
    <span className="absolute inset-0 overflow-hidden">
      <span className="absolute inset-x-0 top-0 h-1/2 opacity-80" style={DUSK_DUST} />
      {/* One photograph across both doors: each leaf shows its half. */}
      <span className="absolute bottom-0 h-[46%] w-[200%]" style={{ [side]: 0 }}>
        <AngkorPhoto fade="top" priority sizes="(max-width: 640px) 100vw, 640px" className="size-full object-[50%_40%]" />
      </span>
      <span
        className={side === "left" ? "absolute inset-y-4 right-2 left-4 rounded-l-card border" : "absolute inset-y-4 right-4 left-2 rounded-r-card border"}
        style={{ borderColor: accent }}
      />
      <span
        className={side === "left" ? "absolute inset-y-6 right-3.5 left-6 rounded-l-lg border opacity-50" : "absolute inset-y-6 right-6 left-3.5 rounded-r-lg border opacity-50"}
        style={{ borderColor: accent }}
      />
      {/* Darker at the outer edge and the seam, so they read as two leaves. */}
      <span
        className="absolute inset-0"
        style={{ background: `linear-gradient(${side === "left" ? 90 : 270}deg, rgba(20,8,24,0.45), transparent 40%, transparent 88%, rgba(20,8,24,0.4))` }}
      />
    </span>
  ),
  seal: () => ({
    background: "radial-gradient(circle at 34% 26%, #FBEBBB 0%, #E8C877 38%, #C9A24B 72%, #9A7A3A 100%)",
    borderColor: DUSK.goldLight,
    ink: DUSK.plum,
    shadow: "0 1px 0 #FFF3CF inset, 0 0 0 1px #8A6420, 0 8px 18px rgba(20,8,24,0.55)",
  }),
};
