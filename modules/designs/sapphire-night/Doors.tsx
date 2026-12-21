import type { DoorsSpec } from "../types";
import { SapphireDoorsContent, SapphireDoorsGlow } from "./DoorsGlow";
import { playSapphireChime } from "./openingSound";

/** The two leaves share one picture, split exactly at the centre moulding. */
export const sapphireNightDoors: DoorsSpec = {
  hinged: true,
  opening: { start: 0.55, end: 2.75, total: 3, sound: playSapphireChime },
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
              style={{
                backgroundImage: "url(/templates/sapphire-night/kbach-doors.webp)",
                backgroundSize: `200% ${100 / height}%`,
                backgroundPosition: `${side} ${100 * start / (1 - height)}%`,
              }}
            >
              {i === 1 && (
                <>
                  {/* Reuse the exact middle crop for the moving brass, leaving the lotus fixed. */}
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
  Overlay: SapphireDoorsGlow,
  Content: SapphireDoorsContent,
};
