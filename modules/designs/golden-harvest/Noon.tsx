"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { Ground, Trees } from "./Field";
import { going, mix } from "./film";

/** The same field in the flat light of noon, along the foot of the date's page: it comes out of the paper and goes a little slower than it. */
export function Noon() {
  const box = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  useEffect(() => {
    const el = box.current, land = el?.firstElementChild as HTMLElement | null;
    if (!el || !land || reduced) return;
    const stop = going(el, { from: 1, to: 0 }, { draw: (at) => { land.style.transform = `translate3d(0, ${mix(-34, 26, at).toFixed(1)}px, 0)`; } });
    return () => { stop(); land.removeAttribute("style"); };
  }, [reduced]);
  return <div ref={box} aria-hidden className="gh-noon"><div><span className="gh-at"><Trees /><Ground hour="late" /></span></div></div>;
}
