import type { DoorsSpec } from "../types";
import { Art, Wat } from "./art";
import { DuskLatch, Gateway } from "./Latch";

/**
 * "The Lotus Latch": two leaves that share one photograph of Angkor Wat, the very crop that lies
 * behind them, so the horizon stays where it is while they swing open. A bronze lotus clasps the
 * seam; each leaf carries its half away (./doors.css, ./Latch.tsx).
 */
export const angkorDuskDoors: DoorsSpec = {
  hinged: true,
  opening: { start: 0.85, end: 1.95, total: 2.4 },
  panelBg: () => "#24172F",
  Panel: ({ side, opening }) => (
    <span className="ad-leaf" data-side={side} data-opening={opening || undefined}>
      <span className="ad-leaf-photo"><Wat /><span className="ad-water"><i /><i /><i /><i /><i /><i /><i /></span></span>
      <span className="ad-leaf-shade" />
      <span className="ad-leaf-rule" />
      <span className="ad-leaf-clasp"><Art name="clasp" w={420} h={420} eager className="ad-clasp" /></span>
    </span>
  ),
  Overlay: Gateway,
  Content: DuskLatch,
};
