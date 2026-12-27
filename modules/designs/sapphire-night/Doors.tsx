import type { DoorsSpec } from "../types";
import { SapphireDoorsFront } from "./DoorsFront";
import { playSapphireChime } from "./openingSound";
import { ART } from "./palette";

/**
 * "The Midnight Jewel": two carved navy doors, held by one sapphire clasp between their pulls
 * (./DoorsFront). The two leaves share one picture, split exactly at the centre moulding.
 * `opening` is the time line in Doors.css: change both together.
 */
export const sapphireNightDoors: DoorsSpec = {
  hinged: true,
  opening: { start: 1.1, end: 2.3, total: 3.2, sound: playSapphireChime },
  Panel: ({ side, opening }) => (
    <span aria-hidden data-opening={opening} data-leaf={side} className="sn-door-leaf @container absolute inset-0 overflow-hidden">
      {/* Each leaf's middle crop is 512 x 384. Only stretch the panels above and below.
          The three crops meet at 48% and 73% of the original picture. */}
      <span className="absolute inset-0 grid" style={{ gridTemplateRows: "48fr 75cqw 27fr" }}>
        {[0, 0.48, 0.73].map((start, i) => {
          const height = [0.48, 0.25, 0.27][i];
          return (
            <span
              key={start}
              className="relative"
              style={{ backgroundImage: `url(${ART.doors})`, backgroundSize: `200% ${100 / height}%`, backgroundPosition: `${side} ${(100 * start) / (1 - height)}%` }}
            >
              {i === 1 && (
                <>
                  {/* Reuse the exact middle crop for the moving gold, leaving the lotus fixed. */}
                  <span className="sn-ring-shadow" />
                  <span className="sn-ring" style={{ background: "inherit" }} />
                </>
              )}
            </span>
          );
        })}
      </span>
      <span className="sn-kbach-shine" />
    </span>
  ),
  Content: SapphireDoorsFront,
};
