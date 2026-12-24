"use client";

import { useContext, useEffect, useRef, type ReactNode, type RefObject } from "react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { DoorsOpenContext } from "@/modules/guest/components/reveal";
import { going } from "./film";

type Props = { as?: "div" | "li" | "p"; children: ReactNode; className?: string; lang?: string; from?: number; to?: number };

/** Shows `el` as far as it has got: `--in` (or `--up`) from 0 to 1. Finished, it carries nothing. */
export function write(el: HTMLElement, at: number, name: "in" | "up" = "in") {
  if (at >= 1) {
    delete el.dataset[name];
    el.style.removeProperty(`--${name}`);
  } else {
    el.dataset[name] = "";
    el.style.setProperty(`--${name}`, Math.max(0, at).toFixed(4));
  }
}

function useWritten(ref: RefObject<HTMLElement | null>, from: number, to: number, name: "in" | "up") {
  const opened = useContext(DoorsOpenContext);
  const reduced = useReducedMotion();
  useEffect(() => {
    const el = ref.current;
    if (!el || !opened || reduced) return;
    const stop = going(el, from, to, { draw: (at) => write(el, at, name) });
    return () => { stop(); write(el, 1, name); };
  }, [ref, opened, reduced, from, to, name]);
}

/**
 * A block that is written as the page moves: it begins when its top comes up over the tab
 * bar and is finished a quarter of a screen higher, and scrolling back up takes it away the
 * same way. What that does to the things marked inside it is in reveal.css (`as-lift` for
 * words and paper, `as-bloom`, `as-trace`, `as-rule-in`, `as-glint` for ornaments). The
 * block itself never moves, so it can be measured. Never put one inside another.
 */
export function AutumnReveal({ as: Tag = "div", children, className, lang, from = 0.97, to = 0.7 }: Props) {
  const ref = useRef<HTMLElement>(null);
  useWritten(ref, from, to, "in");
  return <Tag ref={ref as never} lang={lang} className={className}>{children}</Tag>;
}

/** Something large that opens or stands up as it comes (`--up`): the folio, the programme, the guest book, the gift's box. Reveals may lie inside it. */
export function AutumnRise({ as: Tag = "div", children, className, from = 1, to = 0.38 }: Props) {
  const ref = useRef<HTMLElement>(null);
  useWritten(ref, from, to, "up");
  return <Tag ref={ref as never} className={className}>{children}</Tag>;
}
