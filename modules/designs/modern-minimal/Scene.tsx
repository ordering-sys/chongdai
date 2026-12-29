"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { ease, enter, going, viewOf, wind } from "./film";

/** A part's distance down `root`, whatever its transform is just now. */
function topIn(el: HTMLElement, root: HTMLElement) {
  let top = 0;
  for (let e: Element | null = el; e instanceof HTMLElement && e !== root; e = e.offsetParent) top += e.offsetTop;
  return top;
}

/** Small entrances by what they are (words slide but never fade, so they can be read at every moment): the two families come in from their own sides, the jasmine opens on its day. */
const ENTRANCES: { of: string; frames: Keyframe[]; byParent?: boolean }[] = [
  { of: ".jm-invite .grid > :first-child", frames: [{ transform: "translate3d(-46px, 0, 0)" }, { transform: "none" }] },
  { of: ".jm-invite .grid > :last-child", frames: [{ transform: "translate3d(46px, 0, 0)" }, { transform: "none" }] },
  { of: ".jm-month-days img", byParent: true, frames: [{ transform: "translate3d(16px, -46px, 0) rotate(-170deg) scale(0.2)", opacity: 0 }, { transform: "none", opacity: 1 }] },
  { of: ".jm-entry", frames: [{ transform: "translate3d(0, 44px, 0)" }, { transform: "none" }] },
];

type Props = { as?: "section" | "div"; children: ReactNode; className?: string } & Pick<React.AriaAttributes, "aria-labelledby">;

/**
 * A stretch of the page whose light and lines follow the guest's scrolling, both ways:
 *
 * - `data-move="x,y"`: a shadow that travels that many px in all while the section goes by, and
 *   is in its own place halfway;
 * - `data-line`: a fine rule that is drawn from its start as it comes up the screen;
 * - `data-glide`: words that come to rest a little way up the screen. They are never faded, so
 *   they can be read wherever the guest stops.
 *
 * On the server and for a guest who asked for less motion everything stands in its place.
 */
export function Scene({ as: Tag = "section", children, className, ...aria }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  useEffect(() => {
    const el = ref.current;
    if (!el || reduced) return;
    const all = (name: string) => [...el.querySelectorAll<HTMLElement>(`[data-${name}]`)];
    const moves = all("move").map((e) => {
      const [x, y] = e.dataset.move!.split(",").map((v) => Number(v) / 2);
      return wind(e, [{ transform: `translate3d(${-x}px, ${-y}px, 0)` }, { transform: `translate3d(${x}px, ${y}px, 0)` }]);
    });
    const parts = [
      ...all("line").map((e) => ({ e, line: true, top: 0, shown: -1, film: wind(e, [{ transform: "scaleX(0)" }, { transform: "none" }]) })),
      ...all("glide").map((e) => ({ e, line: false, top: 0, shown: -1, film: wind(e, [{ transform: "translate3d(0, 34px, 0)" }, { transform: "none" }]) })),
    ];
    let high = 1, view = 1;
    const stop = going(el, { from: 1, to: 0 }, {
      lag: 90,
      measure: () => {
        high = el.offsetHeight;
        view = viewOf(el) / (el.getBoundingClientRect().height / (high || 1) || 1);
        for (const p of parts) p.top = topIn(p.e, el);
      },
      draw: (at) => {
        for (const m of moves) m.to(at);
        // How far the section's top is above the lower edge of the screen, in screens.
        const seen = (at * (view + high)) / view;
        for (const p of parts) {
          const q = p.line ? ease(0.02, 0.5, seen - p.top / view) : ease(-0.02, 0.3, seen - p.top / view);
          if (q !== p.shown) p.film.to((p.shown = q));
        }
      },
    });
    const entrances = ENTRANCES.flatMap(({ of, frames, byParent }) =>
      [...el.querySelectorAll<HTMLElement>(of)].map((e) => enter(e, frames, { by: byParent ? e.parentElement! : e })));
    return () => { stop(); for (const end of entrances) end(); for (const f of [...moves, ...parts.map((p) => p.film)]) f.end(); };
  }, [reduced]);
  return <Tag ref={ref as React.Ref<HTMLDivElement>} className={className} {...aria}>{children}</Tag>;
}
