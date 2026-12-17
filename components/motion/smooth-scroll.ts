import { cancelFrame, frame, type FrameData } from "motion/react";
import Lenis, { type LenisOptions } from "lenis";
import "lenis/dist/lenis.css";

/**
 * A Lenis scroller with the invitation's feel, the same on the guest page and
 * in every preview: soft, but it answers the wheel at once and turns round
 * without dragging. It moves inside motion's own frame loop, so the page and
 * its scroll effects (parallax, reveals) update in the same frame.
 * Returns the instance and a function that removes it.
 */
export function createSmoothScroll(options: LenisOptions = {}) {
  const lenis = new Lenis({ lerp: 0.085, wheelMultiplier: 0.9, ...options, autoRaf: false });
  const tick = ({ timestamp }: FrameData) => lenis.raf(timestamp);
  frame.update(tick, true);
  return {
    lenis,
    destroy() {
      cancelFrame(tick);
      lenis.destroy();
    },
  };
}
