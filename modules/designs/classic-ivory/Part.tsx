"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { cn } from "@/lib/cn";
import { ease, going, wind } from "./film";

/**
 * One part of the letter with its own length of the margin thread: it comes up through one hole and
 * goes down through the next, so the binding stays whole whichever parts the host left out.
 *
 * A faint thread is always there. The full one is drawn down over it as far as the guest has read,
 * with a little light at its tip, and is taken back on the way up. `data-rise`: words that come to
 * rest a little way up the screen; they slide but never fade, so they can always be read.
 * On the server, and for a guest who asked for less motion, all of it stands in its place.
 */
export function Part({ children, className, ...rest }: { children: ReactNode; className?: string } & Pick<React.AriaAttributes, "aria-labelledby">) {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  useEffect(() => {
    const el = ref.current;
    if (!el || reduced) return;
    const thread = wind(el.querySelector(".ci-thread > b"), [{ clipPath: "inset(0 0 100% 0)" }, { clipPath: "inset(0)" }]);
    const glow = wind(el.querySelector(".ci-thread > u > i"), [{ transform: "translateY(-100%)" }, { transform: "none" }]);
    // Every part's tip is at the same height of the screen, so one light seems to run down the whole letter.
    const stop = going(el, { from: 0.7, to: 0.7 }, { lag: 90, draw: (q) => { thread.to(q); glow.to(q); } });
    const words = [...el.querySelectorAll<HTMLElement>("[data-rise]")].map((e) => {
      const film = wind(e, [{ transform: "translate3d(0, 34px, 0)" }, { transform: "none" }]);
      // Measured by what holds it: the words themselves move, and would chase their own place.
      const end = going(e.parentElement!, { from: 0.96, to: 0.7, edge: "top" }, { lag: 110, draw: (q) => film.to(ease(0, 1, q)) });
      return () => { end(); film.end(); };
    });
    return () => { stop(); thread.end(); glow.end(); for (const end of words) end(); };
  }, [reduced]);
  return (
    <section ref={ref} className={cn("ci-part", className)} {...rest}>
      <span aria-hidden className="ci-thread"><s /><b /><u><i /></u></span>
      {children}
    </section>
  );
}
