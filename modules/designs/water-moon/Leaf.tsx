/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */
import { Flame } from "./Flame";
import { ART } from "./palette";

/**
 * One leaf of the pavilion doors: rosewood with turned posts above, silver leaves beaten up from behind,
 * a ring pull and its half of the lotus lock. The box round it is the shell's own hinged panel (or the
 * still cover's).
 */
export function Leaf({ side }: { side: "left" | "right" }) {
  return (
    <span aria-hidden className="wm-leaf" data-side={side}>
      <img src={ART.door[side]} width={560} height={1876} alt="" fetchPriority="high" className="wm-leaf-wood" />
      <span className="wm-sheen"><i /></span>
      <span className="wm-leaf-edge" />
      <img src={ART.pull} width={240} height={263} alt="" className="wm-pull" />
      <span className="wm-latch"><img src={ART.lock} width={460} height={460} alt="" fetchPriority="high" /></span>
      <span className="wm-leaf-shade" />
    </span>
  );
}

/** What stands before the closed doors: the tuberose, and a lantern on the sill whose flame lights the wood. */
export function Sill() {
  return (
    <>
      <span aria-hidden className="wm-warm" />
      <img src={ART.spray} width={560} height={747} alt="" className="wm-gate-flower" />
      <span aria-hidden className="wm-sill"><i className="wm-contact" /><img src={ART.lantern} width={760} height={547} alt="" /><Flame beat={0.8} /></span>
    </>
  );
}

/** The whole lock, over the seam: it turns in one piece, and then its two halves go with the doors. */
export const Lock = () => <span aria-hidden className="wm-lock"><img src={ART.lock} width={460} height={460} alt="" /><i /></span>;
