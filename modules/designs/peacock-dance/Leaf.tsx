/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */
import { ART } from "./palette";

/** One leaf of the garden doors: cobalt timber, its edge, and its half of the copper feather eye. The box round it is the shell's own hinged panel (or the still cover's). */
export function Leaf({ side }: { side: "left" | "right" }) {
  return (
    <span aria-hidden className="pd-leaf" data-side={side}>
      <img src={ART.leaf[side]} width={560} height={1876} alt="" fetchPriority="high" className="pd-leaf-wood" />
      <span className="pd-leaf-edge" />
      <span className="pd-leaf-shade" />
      <span className="pd-pull"><img src={ART.eye} width={300} height={397} alt="" fetchPriority="high" /></span>
    </span>
  );
}
