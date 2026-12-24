"use client";

import { useContext, useEffect, type RefObject } from "react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { DoorsOpenContext } from "@/modules/guest/components/reveal";
import { scrollRoot } from "./scroll-root";

/** How long the leaf takes round the frame (ms). */
const WAY = 850;

/** A stop on the way: from the frame's middle, in half widths and half heights of it, so a new size of screen needs no measuring. */
const at = (x: number, y: number, turn: number, scale: number) => `translate(calc(var(--fw) * ${x / 2}), calc(var(--fh) * ${y / 2})) rotate(${turn}deg) scale(${scale})`;
/** Where the leaf waits while the guest is away: the frame's lower left corner. */
const CORNER = at(-0.94, 0.98, -24, 0.33);
/** Up the left side, over the top, down the right, and to its place beside the dahlia (`--rx`… in opening.css), one full turn later. */
const PATH = [
  { offset: 0, transform: CORNER },
  { offset: 0.14, transform: at(-1.06, 0.3, 6, 0.36) },
  { offset: 0.32, transform: at(-0.98, -0.86, 46, 0.37) },
  { offset: 0.5, transform: at(-0.2, -1.08, 92, 0.38) },
  { offset: 0.67, transform: at(0.86, -1.02, 152, 0.37) },
  { offset: 0.82, transform: at(1.08, 0.1, 236, 0.36) },
  { offset: 0.92, transform: at(0.7, 0.88, 330, 0.35) },
  { offset: 1, transform: "translate(var(--rx), var(--ry)) rotate(calc(var(--rr) + 360deg)) scale(var(--rs))" },
];

/**
 * "The Second Breeze": when the guest comes back to the top, the copper leaf lifts
 * from the frame's lower corner, follows its outer edge and settles beside the dahlia
 * again, as one narrow light passes along the brass.
 *
 * It is made ready only when the whole first section has left the screen, and plays
 * once, when `marker` (a point in the frame) is back in view or the top is reached.
 * Then it waits for the next full departure: small turns, a sheet closing or a change
 * of layout can't start it. It never touches the cover, the music, the book or focus.
 */
export function useSecondBreeze(hero: RefObject<HTMLElement | null>, marker: RefObject<HTMLElement | null>) {
  const opened = useContext(DoorsOpenContext);
  const reduced = useReducedMotion();

  useEffect(() => {
    const section = hero.current, point = marker.current;
    const leaf = section?.querySelector<HTMLElement>(".as-breeze"), light = section?.querySelector<HTMLElement>(".as-fillet-light");
    if (!opened || reduced || !section || !point || !leaf || !light) return;
    const root = scrollRoot(section);
    let ready = false;
    let playing: Animation[] = [];
    const stop = () => { playing.forEach((a) => a.cancel()); playing = []; };

    const away = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) return;
      stop();
      ready = true;
      leaf.style.transform = CORNER;
    }, { root });
    const back = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting || !ready) return;
      ready = false;
      stop();
      playing = [
        leaf.animate(PATH, { duration: WAY, easing: "cubic-bezier(0.4, 0.1, 0.35, 1)" }),
        light.animate([{ translate: "-75% 0" }, { translate: "75% 0" }], { duration: WAY * 0.8, delay: WAY * 0.12, easing: "ease-in-out" }),
      ];
      leaf.style.transform = "";
    }, { root, rootMargin: "-8% 0px 0px 0px" });
    away.observe(section);
    back.observe(point);
    return () => { away.disconnect(); back.disconnect(); stop(); leaf.style.transform = ""; };
  }, [opened, reduced, hero, marker]);
}
