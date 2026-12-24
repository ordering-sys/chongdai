"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { passing } from "./film";

/** The gravel line of the day (theme.css). It reaches as far as the guest has read, and goes back with them. */
export function PathWay() {
  const ref = useRef<HTMLSpanElement>(null);
  const reduced = useReducedMotion();
  useEffect(() => {
    const el = ref.current, path = el?.parentElement;
    if (!el || !path || reduced) return;
    const stop = passing(path, 0.74, { draw: (at) => { el.style.transform = `scaleY(${at})`; } });
    return () => { stop(); el.style.transform = ""; };
  }, [reduced]);
  return <span ref={ref} aria-hidden className="lc-path-way" />;
}
