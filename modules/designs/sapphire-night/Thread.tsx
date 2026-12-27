"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { going } from "./film";

/**
 * The engraved gold line that joins two sections. The moon's reflection runs down it as the
 * page goes by, and up it again on the way back.
 */
export function Thread() {
  const line = useRef<HTMLSpanElement>(null);
  const reduced = useReducedMotion();
  useEffect(() => {
    const el = line.current;
    if (!el || reduced) return;
    const glint = el.firstElementChild as HTMLElement;
    const stop = going(el, { from: 0.94, to: 0.5 }, {
      draw: (at) => {
        glint.style.transform = `translate3d(0, ${(at * 100).toFixed(2)}%, 0)`;
        glint.style.opacity = `${Math.min(1, at * 8, (1 - at) * 8)}`;
      },
    });
    return () => { stop(); glint.removeAttribute("style"); };
  }, [reduced]);
  return <span ref={line} aria-hidden className="sn-thread"><i /></span>;
}
