"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { Leaf } from "./art";
import { clamp, scene } from "./film";
import type { LeafKind } from "./palette";

const KINDS: LeafKind[] = ["amber", "copper", "oxblood", "gold", "wine"];
/** The same "random" leaves on every visit and on the server. */
const seeded = (seed: number) => () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };

/**
 * A breath of the breeze between two parts of the page: maple leaves go across it from the
 * lower left to the upper right as the line between them comes up the screen, some near and
 * out of focus, some far, and go back the way they came when the guest scrolls up. When the page
 * stands still they are gone after a moment, so none stays over what is being read. `side` -1 blows from the right.
 */
export function Gust({ seed, leaves = 6, side = 1 }: { seed: number; leaves?: number; side?: 1 | -1 }) {
  const air = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const next = seeded(seed * 7919 + 13);
  const set = Array.from({ length: leaves }, (_, i) => {
    const close = i % 3 === 1;
    return { kind: KINDS[(i + seed) % KINDS.length], close, w: Math.round(close ? 84 + next() * 46 : 26 + next() * 30), from: next() * 0.3, lane: 0.06 + ((i + next() * 0.7) / leaves) * 0.72, wave: next() * 6.28, turn: 260 + next() * 300 };
  });

  useEffect(() => {
    const el = air.current;
    if (!el || reduced) return;
    const parts = [...el.children] as HTMLElement[];
    let w = 390, h = 700, rest = 0;
    const stop = scene(el, (root) => {
      const view = root ? root.clientHeight : window.innerHeight, box = el.getBoundingClientRect();
      const line = box.top + box.height / 2 - (root ? root.getBoundingClientRect().top : 0);
      return (view * 1.12 - line) / (view * 1.24);
    }, {
      measure: () => { w = el.clientWidth; h = el.clientHeight / 1.7; },
      draw: (at) => {
        delete el.dataset.rest;
        window.clearTimeout(rest);
        rest = window.setTimeout(() => { el.dataset.rest = ""; }, 260);
        parts.forEach((leaf, i) => {
        const l = set[i], p = (at - l.from) / (l.close ? 0.52 : 0.68);
        const seen = p > 0 && p < 1;
        leaf.style.visibility = seen ? "visible" : "hidden";
        if (!seen) return;
        const along = -0.16 + 1.32 * p, x = (side > 0 ? along : 1 - along) * w;
        // Its height on the screen (it climbs as it goes, on a long wave), less the height of the line it is hung from.
        const y = (l.lane + 0.36 - 0.5 * p + 0.05 * Math.sin(p * 7 + l.wave) - (1.12 - 1.24 * at)) * h;
        const lift = Math.sin(Math.PI * clamp(p));
        leaf.style.transform = `translate3d(${(x - l.w / 2).toFixed(1)}px, ${(y - l.w / 2).toFixed(1)}px, 0) rotateX(${(Math.sin(l.wave + p * 9) * 56).toFixed(1)}deg) rotateY(${(Math.sin(l.wave * 2 + p * 7) * 56).toFixed(1)}deg) rotate(${(l.wave * 57 + side * p * l.turn).toFixed(1)}deg) scale(${(0.8 + 0.3 * lift).toFixed(3)})`;
        });
      },
      leave: () => parts.forEach((leaf) => { leaf.style.visibility = "hidden"; }),
      lag: 150,
    });
    return () => { stop(); window.clearTimeout(rest); };
    // The leaves depend on the props only.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduced, seed, leaves, side]);

  return (
    <div aria-hidden className="as-gust-line">
      <div ref={air} className="as-gust">
        {set.map((l, i) => <Leaf key={i} kind={l.kind} shadow={false} large={l.close} className={l.close ? "as-gust-close" : undefined} style={{ "--w": `${l.w}px` } as CSSProperties} />)}
      </div>
    </div>
  );
}
