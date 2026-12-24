"use client";

import { useContext, useEffect, useRef, type CSSProperties } from "react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { DoorsOpenContext } from "@/modules/guest/components/reveal";
import { clamp, scene } from "./film";

/** A piano's white keys. A phone sees the middle of them. */
const KEYS = 52;
/** How many keys lie under the hand at once, on each side of its middle. */
const REACH = 2.6;

/**
 * The piano's keys, at the head of the letter: as the page moves, a hand nobody sees runs
 * over them, up the keyboard on the way down and back again on the way up.
 */
export function Keys() {
  const row = useRef<HTMLDivElement>(null);
  const opened = useContext(DoorsOpenContext);
  const reduced = useReducedMotion();

  useEffect(() => {
    const el = row.current;
    if (!el || !opened || reduced) return;
    const keys = [...el.children] as HTMLElement[], down = new Array<number>(KEYS).fill(0);
    let first = 0, last = KEYS;
    const stop = scene(el, (root) => {
      const view = root ? root.clientHeight : window.innerHeight, top = el.getBoundingClientRect().top - (root ? root.getBoundingClientRect().top : 0);
      return clamp((view * 0.99 - top) / (view * 0.95));
    }, {
      measure: () => {
        const seen = el.parentElement!.clientWidth / keys[0].offsetWidth / 2;
        first = KEYS / 2 - seen - REACH;
        last = KEYS / 2 + seen + REACH;
      },
      draw: (at) => {
        const hand = first + (last - first) * at;
        keys.forEach((key, i) => {
          const near = Math.max(0, 1 - Math.abs(i + 0.5 - hand) / REACH), press = near * near * (3 - 2 * near);
          if (press === down[i]) return;
          down[i] = press;
          key.style.setProperty("--down", press.toFixed(3));
        });
      },
      lag: 70,
    });
    return () => { stop(); for (const key of keys) key.style.removeProperty("--down"); };
  }, [opened, reduced]);

  return (
    <div aria-hidden className="as-keyboard">
      <div ref={row} className="as-keys">{Array.from({ length: KEYS }, (_, i) => <span key={i} style={{ "--k": i % 14 } as CSSProperties} />)}</div>
    </div>
  );
}
