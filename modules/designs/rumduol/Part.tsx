"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { cn } from "@/lib/cn";
import { ease, going, wind } from "./film";

/**
 * One part of the letter. Its woven rule is laid from the middle outwards as the guest arrives, and
 * taken up again on the way back. `data-rise`: words that come to rest a little way up the screen;
 * they slide but never fade, so they can always be read. On the server, and for a guest who asked
 * for less motion, all of it stands in its place.
 */
export function Part({ children, className, ...rest }: { children: ReactNode; className?: string } & Pick<React.AriaAttributes, "aria-labelledby">) {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  useEffect(() => {
    const el = ref.current;
    if (!el || reduced) return;
    const come = (e: HTMLElement, frames: Keyframe[], from: number, to: number) => {
      const film = wind(e, frames);
      // Measured by what holds it: the words themselves move, and would chase their own place.
      const end = going(e.parentElement!, { from, to, edge: "top" }, { lag: 110, draw: (q) => film.to(ease(0, 1, q)) });
      return () => { end(); film.end(); };
    };
    const ends = [...el.querySelectorAll<HTMLElement>("[data-rise]")].map((e) => come(e, [{ transform: "translate3d(0, 34px, 0)" }, { transform: "none" }], 0.96, 0.7));
    const rule = el.querySelector<HTMLElement>(".rd-rule");
    if (rule) ends.push(come(rule, [{ clipPath: "inset(-20px 47%)" }, { clipPath: "inset(-20px 0%)" }], 0.95, 0.66));
    return () => { for (const end of ends) end(); };
  }, [reduced]);
  return <section ref={ref} className={cn("rd-part", className)} {...rest}>{children}</section>;
}
