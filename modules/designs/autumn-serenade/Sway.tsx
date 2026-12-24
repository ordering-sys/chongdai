"use client";

import { useContext, useEffect, useRef, type ReactNode } from "react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { DoorsOpenContext } from "@/modules/guest/components/reveal";
import { clamp, scene } from "./film";

/** A branch in front of the page: it comes in from its own side, moves a little faster than what is behind it, and swings by its stem. */
export function Sway({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const opened = useContext(DoorsOpenContext);
  const reduced = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || !opened || reduced) return;
    const branch = el.firstElementChild as HTMLElement;
    const stop = scene(el, (root) => {
      const view = root ? root.clientHeight : window.innerHeight, box = el.getBoundingClientRect();
      return clamp((view * 1.05 - box.top + (root ? root.getBoundingClientRect().top : 0)) / (view * 1.05 + box.height));
    }, {
      draw: (at) => { branch.style.transform = `translate3d(${((1 - at) * (1 - at) * 34).toFixed(2)}%, ${((0.5 - at) * 46).toFixed(1)}px, 0) rotate(${(Math.sin(at * 7.5) * 3.2 * (1 - at * 0.5) + (1 - at) * 4).toFixed(2)}deg)`; },
      lag: 170,
    });
    return () => { stop(); branch.style.transform = ""; };
  }, [opened, reduced]);

  return <div ref={ref} className={className}>{children}</div>;
}
