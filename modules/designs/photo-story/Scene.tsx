"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { drawn, ease, going, wind } from "./film";

type Props = { as?: "section" | "div"; children: ReactNode; className?: string; style?: React.CSSProperties; /** Butterflies cross it (./Flier.tsx). */ air?: boolean } & Pick<React.AriaAttributes, "aria-labelledby">;

/**
 * A stretch of the page whose foliage follows the guest's scrolling, both ways:
 *
 * - `data-move="x,y,turn"`: leaves or a shadow that travel that far (px, degrees) in all while the
 *   section goes by, and are in their own place halfway;
 * - `data-part="x,y,turn"`: foliage that starts over the scene and has parted by that much once
 *   the scene is in the middle of the screen;
 * - `data-near`: a photograph that comes a little nearer and then lies still;
 * - `data-rise`: words that come to rest a little way up the screen. They slide but never fade, so
 *   they can be read wherever the guest stops.
 *
 * On the server and for a guest who asked for less motion everything stands in its place.
 */
export function Scene({ as: Tag = "section", air, style, children, className, ...aria }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  useEffect(() => {
    const el = ref.current;
    if (!el || reduced) return;
    const all = (name: string) => [...el.querySelectorAll<HTMLElement>(`[data-${name}]`)];
    const way = (v?: string) => v!.split(",").map(Number);
    const at = (x: number, y: number, r: number): Keyframe => ({ transform: `translate3d(${x}px, ${y}px, 0) rotate(${r}deg)` });
    const films = [
      ...all("move").map((e) => { const [x, y, r = 0] = way(e.dataset.move); return wind(e, [at(-x / 2, -y / 2, -r / 2), at(x / 2, y / 2, r / 2)]); }),
      ...all("near").map((e) => wind(e.firstElementChild, drawn((q) => ({ transform: `scale(${1.2 - ease(0, 0.52, q) * 0.2})` })))),
      // Over the scene as it comes, parted by the middle of the screen, closing again behind the guest.
      ...all("part").map((e) => { const [x, y, r = 0] = way(e.dataset.part); return wind(e, drawn((q) => { const k = 1 - ease(0.05, 0.42, q) + ease(0.72, 1, q) * 0.6; return at(-x * k, -y * k, -r * k); })); }),
    ];
    const stop = going(el, { from: 1, to: 0 }, { lag: 80, draw: (q) => { for (const f of films) f.to(q); } });
    const words = all("rise").map((e) => {
      const film = wind(e, [{ transform: "translate3d(0, 38px, 0)" }, { transform: "none" }]);
      // Measured by what holds it: the words themselves move, and would chase their own place.
      const end = going(e.parentElement!, { from: 0.96, to: 0.68, edge: "top" }, { lag: 110, draw: (q) => film.to(ease(0, 1, q)) });
      return () => { end(); film.end(); };
    });
    return () => { stop(); for (const f of films) f.end(); for (const end of words) end(); };
  }, [reduced]);
  return <Tag data-air={air || undefined} style={style} ref={ref as React.Ref<HTMLDivElement>} className={className} {...aria}>{children}</Tag>;
}
