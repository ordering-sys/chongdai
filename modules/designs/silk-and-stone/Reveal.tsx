"use client";

import { useContext, useEffect, useRef, type ReactNode } from "react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { DoorsOpenContext } from "@/modules/guest/components/reveal";
import { watchReturns } from "./watch";

/**
 * A block that catches the light each time it comes back into view: down its edges when
 * the guest is going down the page, back up them on the way up. The app's own reveals
 * play once; this one is made ready again, but only after it has left the screen
 * completely.
 *
 * The block never moves or remounts, so it can be watched and may hold a form or the
 * gallery; only what is marked inside it moves (reveal.css). `data-light` is unset
 * (settled: on the server, without motion, or on screen from the start), then
 * `below` / `above` (off screen on that side), then `play-below` / `play-above`.
 */
export function Lit({ as: Tag = "div", children, className }: { as?: "div" | "li"; children: ReactNode; className?: string }) {
  const opened = useContext(DoorsOpenContext);
  const reduced = useReducedMotion();
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !opened || reduced) return;
    const stop = watchReturns(el, {
      away: (side) => { el.dataset.light = side; },
      back: (side) => { el.dataset.light = `play-${side}`; },
    });
    return () => { stop(); delete el.dataset.light; };
  }, [opened, reduced]);

  return <Tag ref={ref as never} className={className}>{children}</Tag>;
}
