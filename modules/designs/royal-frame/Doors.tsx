import type { DoorsSpec } from "../types";

/** Royal Frame: a second ruled line inside each door, echoing the page border. */
export const royalFrameDoors: DoorsSpec = {
  Panel: ({ side, accent }) =>
    side === "left" ? (
      <>
        <span className="absolute inset-y-4 right-2 left-4 rounded-l-card border" style={{ borderColor: accent }} />
        <span className="absolute inset-y-6 right-3.5 left-6 rounded-l-lg border opacity-70" style={{ borderColor: accent }} />
      </>
    ) : (
      <>
        <span className="absolute inset-y-4 right-4 left-2 rounded-r-card border" style={{ borderColor: accent }} />
        <span className="absolute inset-y-6 right-6 left-3.5 rounded-r-lg border opacity-70" style={{ borderColor: accent }} />
      </>
    ),
};
