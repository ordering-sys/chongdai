"use client";

import { useContext, useEffect, type RefObject } from "react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { DoorsOpenContext } from "@/modules/guest/components/reveal";
import { cometPath } from "./orbit";
import { scrollRoot } from "./scroll-root";

/** How long the comet is seen (ms). */
const WAY = 900;

/**
 * "The Passing Comet": when the guest comes back to the top, a small comet skims the
 * upper orbit, and each of the two stars lights for a moment as it goes by.
 *
 * It is made ready only when the whole first section has left the screen, and plays
 * once, when `marker` (a point in the portrait) is back in view. Then it waits for the
 * next full departure: small turns, a bounce at the top, a sheet closing or a change of
 * layout can't start it. It never touches the cover, the music, the gallery or focus,
 * and the portrait stays as it is. Without motion there is no comet.
 */
export function useComet(hero: RefObject<HTMLElement | null>, marker: RefObject<HTMLElement | null>) {
  const opened = useContext(DoorsOpenContext);
  const reduced = useReducedMotion();

  useEffect(() => {
    const section = hero.current, point = marker.current;
    const comet = section?.querySelector<SVGElement>(".cl-comet");
    const [first, second] = [".cl-star-1 .cl-star-light", ".cl-star-2 .cl-star-light"].map((s) => section?.querySelector<SVGElement>(s));
    if (!opened || reduced || !section || !point || !comet || !first || !second) return;
    const root = scrollRoot(section);
    let ready = false;
    let playing: Animation[] = [];
    const stop = () => { playing.forEach((a) => a.cancel()); playing = []; };

    const away = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) return;
      stop();
      ready = true;
    }, { root });
    const back = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting || !ready) return;
      ready = false;
      stop();
      const flare = [{ scale: 1 }, { scale: 1.65, offset: 0.35 }, { scale: 1 }];
      playing = [
        comet.animate(cometPath(), { duration: WAY, easing: "cubic-bezier(0.35, 0.1, 0.55, 1)" }),
        comet.animate([{ opacity: 0 }, { opacity: 1, offset: 0.12 }, { opacity: 1, offset: 0.76 }, { opacity: 0 }], { duration: WAY }),
        second.animate(flare, { duration: 420, delay: WAY * 0.1, easing: "ease-out" }),
        first.animate(flare, { duration: 420, delay: WAY * 0.56, easing: "ease-out" }),
      ];
      playing[0].id = "cl-comet";
    }, { root, rootMargin: "-8% 0px 0px 0px" });
    away.observe(section);
    back.observe(point);
    return () => { away.disconnect(); back.disconnect(); stop(); };
  }, [opened, reduced, hero, marker]);
}
