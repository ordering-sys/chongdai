"use client";

import { useContext, useEffect, useRef, type ReactNode } from "react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { DoorsOpenContext } from "@/modules/guest/components/reveal";
import { scrollRoot } from "./scroll-root";

type Props = { as?: "div" | "li"; children: ReactNode; className?: string };

/**
 * A block whose details settle each time it comes back into view, from whichever side
 * the guest is coming: a brass line is traced forward on the way down and back on the
 * way up. The shared reveals play once; this one is made ready again.
 *
 * The block itself never moves or remounts, so it can be watched; only what is marked
 * inside it does (reveal.css). It is prepared again only once it has left the screen
 * completely, so a small change of direction replays nothing. `data-cl`:
 * none (settled: on the server, without motion, or in view from the start) →
 * `below` / `above` (out of view, waiting on that side) → `play-below` / `play-above`.
 */
export function StarReveal({ as: Tag = "div", children, className }: Props) {
  const opened = useContext(DoorsOpenContext);
  const reduced = useReducedMotion();
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !opened || reduced) return;
    const root = scrollRoot(el);
    const wait = (side: "below" | "above") => { el.dataset.cl = side; };
    const edge = new IntersectionObserver(([e]) => {
      const view = e.rootBounds;
      if (!e.isIntersecting) return wait(e.boundingClientRect.top >= (view ? view.top + view.height / 2 : 0) ? "below" : "above");
      if (!view || !el.dataset.cl || el.dataset.cl.startsWith("play")) return;
      // A fast scroll may have carried it past unseen: ask again which side it comes from.
      const { top, bottom } = e.boundingClientRect;
      if (top < view.top && bottom < view.bottom) wait("above");
      else if (top > view.top && bottom > view.bottom) wait("below");
    }, { root });
    // The bottom margin is the tab bar's height, more or less.
    const play = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && (el.dataset.cl === "below" || el.dataset.cl === "above")) el.dataset.cl = `play-${el.dataset.cl}`;
    }, { root, rootMargin: "-6% 0px -12% 0px" });
    edge.observe(el);
    play.observe(el);
    return () => {
      edge.disconnect();
      play.disconnect();
      delete el.dataset.cl;
    };
  }, [opened, reduced]);

  return <Tag ref={ref as never} className={className}>{children}</Tag>;
}
