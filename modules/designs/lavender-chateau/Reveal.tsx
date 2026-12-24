"use client";

import { useContext, useEffect, useRef, type ReactNode } from "react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { DoorsOpenContext } from "@/modules/guest/components/reveal";
import { watchReturns } from "./watch";

/**
 * A block that settles each time it comes back into view: from below when the guest is
 * going down the page, from above on the way up. The app's own reveals play once; this
 * one is made ready again, but only after it has left the screen completely.
 *
 * The block never moves or remounts, so it can be watched and may hold a form or the
 * gallery; only what is marked inside it moves (reveal.css). `data-sun` is unset
 * (settled: on the server, without motion, or on screen from the start), then
 * `below` / `above` (off screen on that side), then `play-below` / `play-above`.
 */
export function Sunlit({ children, className }: { children: ReactNode; className?: string }) {
  const opened = useContext(DoorsOpenContext);
  const reduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !opened || reduced) return;
    const stop = watchReturns(el, {
      away: (side) => { el.dataset.sun = side; },
      back: (side) => { el.dataset.sun = `play-${side}`; },
    });
    return () => { stop(); delete el.dataset.sun; };
  }, [opened, reduced]);

  return <div ref={ref} className={className}>{children}</div>;
}
