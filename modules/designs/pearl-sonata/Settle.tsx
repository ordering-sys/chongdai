"use client";

import { useContext, useEffect, useRef, type ReactNode } from "react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { DoorsOpenContext } from "@/modules/guest/components/reveal";
import { watchEdges } from "./watch";

/**
 * A block that comes to rest each time it enters the screen, upwards when the guest is going
 * down the page and downwards on the way back. (The app's shared reveals play once.) It is
 * made ready again only after it has left the screen completely.
 *
 * The block itself never moves or remounts, so it can be observed and can hold a form or the
 * locket; what is marked inside it moves (settle.css). `data-rest` is unset while everything
 * simply stands there (on the server, without motion, before the case is opened), then
 * `below` / `above` while it is off that edge, and `from-below` / `from-above` as it comes in.
 */
export function Settle({ children, className }: { children: ReactNode; className?: string }) {
  const opened = useContext(DoorsOpenContext);
  const reduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !opened || reduced) return;
    const stop = watchEdges(el, {
      gone: (edge) => { el.dataset.rest = edge; },
      back: (edge) => { el.dataset.rest = `from-${edge}`; },
    });
    return () => { stop(); delete el.dataset.rest; };
  }, [opened, reduced]);

  return <div ref={ref} className={className}>{children}</div>;
}
