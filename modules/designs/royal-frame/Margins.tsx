"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { going } from "./film";

/** The reading margins: the arch's double line carried down both sides of the letter. A brighter length of it grows as far as the guest has read, and shrinks again on the way up. */
export function Margins() {
  const box = useRef<HTMLSpanElement>(null);
  const reduced = useReducedMotion();
  useEffect(() => {
    const el = box.current;
    if (!el || reduced) return;
    const read = [...el.querySelectorAll<HTMLElement>("b")];
    const stop = going(el, { from: 0.7, to: 0.86 }, { draw: (at) => { for (const r of read) r.style.transform = `scaleY(${at.toFixed(5)})`; } });
    return () => { stop(); for (const r of read) r.removeAttribute("style"); };
  }, [reduced]);
  return <span ref={box} aria-hidden className="rf-margins">{(["left", "right"] as const).map((s) => <i key={s} data-side={s}><b /></i>)}</span>;
}
