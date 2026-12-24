"use client";

import { useContext, useEffect, type RefObject } from "react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { DoorsOpenContext } from "@/modules/guest/components/reveal";
import { watchReturns } from "./watch";

/** How long the light takes (ms). */
const PASS = 850;

/**
 * "A Fold of Light": when the guest comes back to the top, one slanting band of light
 * rises from the hem of the silk across the inner edge of the arch, and is gone. It lies
 * under the portrait, so no face is ever crossed by it.
 *
 * It is made ready only when the whole first section has left the screen, and plays once
 * when `point` (in the lower part of the portrait) is back. Small turns, a bounce at the
 * top, a closing sheet or a change of layout can't start it. It touches nothing else:
 * not the walls, the music, the gallery or focus. Without motion there is none.
 */
export function useFold(hero: RefObject<HTMLElement | null>, point: RefObject<HTMLElement | null>) {
  const opened = useContext(DoorsOpenContext);
  const reduced = useReducedMotion();

  useEffect(() => {
    const el = hero.current;
    if (!el || !point.current || !opened || reduced) return;
    let playing: Animation[] = [];
    const stop = () => { playing.forEach((a) => a.cancel()); playing = []; };
    const unwatch = watchReturns(el, {
      away: stop,
      back: () => {
        stop();
        const at = (x: number, y: number) => `calc(var(--u) * ${x}) calc(var(--u) * ${y})`;
        // The silk and the stone each show their own part of the same band.
        playing = [...el.querySelectorAll(".ss-fold > i")].map((band) => band.animate(
          [{ opacity: 0, translate: at(-430, 330) }, { opacity: 1, offset: 0.14 }, { opacity: 1, offset: 0.62 }, { opacity: 0, translate: at(420, -430) }],
          { duration: PASS, easing: "cubic-bezier(0.35, 0.1, 0.4, 1)", id: "ss-fold" },
        ));
      },
    }, { point: point.current, margin: "0px 0px -12% 0px" });
    return () => { unwatch(); stop(); };
  }, [opened, reduced, hero, point]);
}
