"use client";

import { useContext, useEffect, useRef, type ReactNode } from "react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { DoorsOpenContext } from "@/modules/guest/components/reveal";
import { scrollRoot } from "./scroll-root";

type Props = { as?: "div" | "li" | "p"; children: ReactNode; className?: string; lang?: string };

/**
 * A block that settles into place each time it comes back into view, from whichever
 * side the guest is coming: a breath from below on the way down, from above on the way up.
 *
 * The block itself never moves, so it can be watched; only what is marked inside it
 * does (reveal.css: `as-lift` for words and paper, `as-bloom`, `as-trace`, `as-glint`,
 * `as-sway` for ornaments). It is prepared again only once it has left the screen
 * completely, so a small change of direction replays nothing. `data-as`:
 * none (settled: on the server, without motion, or in view from the start) →
 * `below` / `above` (out of view, waiting on that side) → `play-below` / `play-above`.
 */
export function AutumnReveal({ as: Tag = "div", children, className, lang }: Props) {
  const opened = useContext(DoorsOpenContext);
  const reduced = useReducedMotion();
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !opened || reduced) return;
    const root = scrollRoot(el);
    const wait = (side: "below" | "above") => { el.dataset.as = side; };
    // Leaving: get ready on the side it left by. Entering: a fast scroll may have carried it past unseen, so ask again.
    const edge = new IntersectionObserver(([e]) => {
      const view = e.rootBounds;
      if (!e.isIntersecting) return wait(e.boundingClientRect.top >= (view ? view.top + view.height / 2 : 0) ? "below" : "above");
      if (!view || !el.dataset.as || el.dataset.as.startsWith("play")) return;
      const { top, bottom } = e.boundingClientRect;
      // Whole in view at once (a quick flick): it came from the side it was waiting on.
      if (top < view.top && bottom < view.bottom) wait("above");
      else if (top > view.top && bottom > view.bottom) wait("below");
    }, { root });
    // The bottom margin is the tab bar's height, more or less.
    const play = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && (el.dataset.as === "below" || el.dataset.as === "above")) el.dataset.as = `play-${el.dataset.as}`;
    }, { root, rootMargin: "-6% 0px -12% 0px" });
    edge.observe(el);
    play.observe(el);
    return () => {
      edge.disconnect();
      play.disconnect();
      delete el.dataset.as;
    };
  }, [opened, reduced]);

  return <Tag ref={ref as never} lang={lang} className={className}>{children}</Tag>;
}
