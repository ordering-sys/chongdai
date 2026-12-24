"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { going } from "./film";

/** The height on the screen the guest reads at: the light on the cord keeps to it. */
const READING = 0.62;

/**
 * The silk cord the programme hangs on. It is drawn as far as the guest has read, with one
 * small light at its end that touches each pearl it reaches: down the day on the way down the
 * page, and up again on the way back. The words themselves are always there. Without motion
 * the whole cord simply lies there.
 */
export function Cord({ children }: { children: ReactNode }) {
  const box = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  useEffect(() => {
    const el = box.current;
    if (!el || reduced) return;
    const cord = el.querySelector<HTMLElement>(".ps-cord")!, silk = cord.querySelector<HTMLElement>("b")!, spark = cord.querySelector<HTMLElement>("i")!;
    const pearls = [...el.querySelectorAll<HTMLElement>(".ps-pearl")];
    let long = 1, from = 0, places: number[] = [];
    const stop = going(el, { from: READING }, {
      measure: () => {
        long = cord.offsetHeight || 1;
        from = cord.offsetTop;
        const top = el.getBoundingClientRect().top, zoom = el.getBoundingClientRect().height / (el.offsetHeight || 1);
        places = pearls.map((p) => { const box = p.getBoundingClientRect(); return (box.top + box.height / 2 - top) / zoom; });
      },
      draw: (at) => {
        const y = at * el.offsetHeight, along = Math.min(long, Math.max(0, y - from));
        silk.style.clipPath = `inset(0 -8px ${long - along}px)`;
        spark.style.transform = `translate3d(0, ${along}px, 0)`;
        spark.style.opacity = at > 0.001 && at < 0.999 ? "1" : "0";
        pearls.forEach((p, i) => p.toggleAttribute("data-lit", y >= places[i] - 4));
      },
    });
    el.dataset.drawn = "";
    return () => { stop(); delete el.dataset.drawn; for (const part of [silk, spark]) part.removeAttribute("style"); for (const p of pearls) p.removeAttribute("data-lit"); };
  }, [reduced]);

  return (
    <div ref={box} className="ps-strandway relative">
      <span aria-hidden className="ps-cord"><b /><i /></span>
      {children}
    </div>
  );
}
