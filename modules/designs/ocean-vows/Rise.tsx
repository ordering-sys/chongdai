"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { cn } from "@/lib/cn";
import { ease, going, wind } from "./film";

/** Where things come from. Every one ends exactly in its place. */
const FROM = {
  rise: "translate3d(0, 48px, 0) scale(0.965)",
  left: "translate3d(-38px, 26px, 0)",
  right: "translate3d(38px, 26px, 0)",
  /** A sheet of paper laid down on the sand. */
  lay: "perspective(1000px) translate3d(0, 78px, 0) rotateX(20deg) scale(0.94)",
  /** A pearl dropping into place. */
  drop: "translate3d(0, -34px, 0) scale(0.3)",
  /** A strand let go at one side. */
  swing: "translate3d(0, -26px, 0) rotate(-7deg)",
} as const;

/**
 * Something that comes to rest a little way up the screen and goes back the same way. It moves but
 * never fades, so it can always be read. `late` lets the parts of one group arrive one after the
 * other (0, 1, 2…); `draw` instead opens a line from its middle outwards. On the server, and for a
 * guest who asked for less motion, it stands in its place.
 */
export function Rise({ children, className, hold, style, from = "rise", late = 0, draw = false }: { children: ReactNode; className?: string; /** Classes of the still box around it, which is what gets measured. */ hold?: string; style?: CSSProperties; from?: keyof typeof FROM; late?: number; draw?: boolean }) {
  const box = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  useEffect(() => {
    const el = box.current;
    if (!el || reduced) return;
    const film = wind(el.firstElementChild, draw ? [{ clipPath: "inset(-20px 49%)" }, { clipPath: "inset(-20px -2%)" }] : [{ transform: FROM[from] }, { transform: "none" }]);
    const stop = going(el, { from: 1 - late * 0.045, to: 0.66 - late * 0.045, edge: "top" }, { lag: 130, draw: (q) => film.to(ease(-0.25, 1, q)) });
    return () => { stop(); film.end(); };
  }, [reduced, from, late, draw]);
  return <div ref={box} className={hold}><div className={cn(className)} style={style}>{children}</div></div>;
}

/** A picture that lags a little behind the page while it goes by, `by` % of its height each way. */
export function Drift({ children, className, by = 6 }: { children: ReactNode; className?: string; by?: number }) {
  const box = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  useEffect(() => {
    const el = box.current;
    if (!el || reduced) return;
    const film = wind(el.firstElementChild, [{ transform: `translate3d(0, ${-by}%, 0)` }, { transform: `translate3d(0, ${by}%, 0)` }]);
    const stop = going(el, { from: 1, to: 0 }, { lag: 90, draw: film.to });
    return () => { stop(); film.end(); };
  }, [reduced, by]);
  return <div ref={box} aria-hidden className={className}><div className="absolute inset-x-0 -inset-y-[14%]">{children}</div></div>;
}
