/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */
import { ART } from "./palette";

/**
 * One leaf of the theatre's doors: timber pierced right through, so that the lit screen behind is really
 * seen between the carving, a ring pull and its half of the blossom lock. The box round it is the shell's
 * own hinged panel (or the still cover's).
 */
export function Leaf({ side }: { side: "left" | "right" }) {
  return (
    <span aria-hidden className="st-leaf" data-side={side}>
      <img src={ART.door[side]} width={560} height={2240} alt="" fetchPriority="high" className="st-leaf-wood" />
      <img src={ART.glow[side]} width={140} height={560} alt="" className="st-leaf-glow" />
      <span className="st-leaf-edge" />
      <img src={ART.pull} width={240} height={252} alt="" className="st-pull" />
      <span className="st-latch"><img src={ART.lock} width={460} height={460} alt="" fetchPriority="high" /></span>
      <span className="st-leaf-shade" />
    </span>
  );
}

/** What stands before the closed doors: a spray of the flame tree by the lower hinge, in a little of the light. */
export const Spray = () => <img src={ART.spray} width={620} height={562} alt="" className="st-gate-flower" />;

/** The whole lock, over the seam: it turns in one piece, and then its two halves go with the doors. */
export const Lock = () => <span aria-hidden className="st-lock"><img src={ART.lock} width={460} height={460} alt="" /><i /></span>;
