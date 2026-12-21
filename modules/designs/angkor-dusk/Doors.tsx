import { DuskAir } from "./DuskAir";
import { DuskBorder } from "./DuskBorder";
import { DuskLatch, LotusPlate } from "./Latch";
import type { DoorsSpec } from "../types";
import { AngkorPhoto, DUSK_DUST, WaterLotus } from "./art";

/**
 * Angkor Dusk's doors: a dusk sky across both leaves and, along the bottom, the
 * photograph of Angkor Wat mirrored in its moat, so the temple splits in two at
 * the seam as the doors open. A gold double rule, and paired brass lotus plates.
 */
export const angkorDuskDoors: DoorsSpec = {
  hinged: true,
  opening: { start: 1.24, end: 3.94, total: 4 },
  panelBg: () => "linear-gradient(180deg, #180f27, #34203f 30%, #513558 53%, #786093 70%, #8C6FA8)",
  Panel: ({ side, accent, opening }) => (
    <>
      <span className="absolute inset-0 overflow-hidden">
        <span className="ad-lacquer absolute inset-x-0 top-0 h-[64%]" />
        <span className="absolute inset-x-0 top-0 h-1/2 opacity-40" style={DUSK_DUST} />
        {/* One photograph across both doors: each leaf shows its half. */}
        <span className="ad-door-sunset absolute bottom-0 h-[46%] w-[200%]" style={{ [side]: 0 }}>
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
        <span aria-hidden className={side === "left" ? "absolute inset-0" : "absolute inset-0 -scale-x-100"}>
          <DuskBorder />
          <span className="ad-door-light absolute inset-y-0 right-0 w-1/3 opacity-0" data-unlocking={opening} />
          <span className="absolute bottom-[max(8%,30px)] left-[27%] w-[46%] max-w-[100px]">
            <WaterLotus cluster={side === "left"} delay={side === "left" ? "0s" : "-3.7s"} />
          </span>
        </span>
      </span>
      <LotusPlate side={side} opening={opening} />
    </>
  ),
  Overlay: DuskAir,
  Content: DuskLatch,
};
