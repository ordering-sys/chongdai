"use client";

import { useContext, useEffect, useRef, type ReactNode } from "react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { DoorsOpenContext } from "@/modules/guest/components/reveal";
import { Leaf, Staff } from "./art";
import { clamp, ease, held, mix, span } from "./film";
import { write } from "./Reveal";
import { Room } from "./Scene";

/** One of the staff's five lines, `t` of the way to being one line with the others. */
const line = (y: number, t: number) => {
  const near = 13 + (y - 13) * (1 - 0.55 * t), mid = 13 + (y - 13) * (1 - 0.97 * t);
  return `M0 ${y}C70 ${y} 96 ${near.toFixed(2)} 150 ${mid.toFixed(2)}S230 ${near.toFixed(2)} 300 ${y}`;
};
const LINES = [1, 7, 13, 19, 25];

/**
 * "The Last Leaf": the camera is back in the room, and while it draws away the afternoon
 * turns to blue hour and one lamp is lit. The staff's five lines draw together into one
 * under the thanks (`children`), and the copper leaf that has come all this way lands on the
 * last page. Without motion it is simply evening.
 */
export function Dusk({ children, words }: { children: ReactNode; words: ReactNode }) {
  const reel = useRef<HTMLDivElement>(null), stage = useRef<HTMLElement>(null);
  const opened = useContext(DoorsOpenContext);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (!reel.current || !stage.current || !opened || reduced) return;
    const get = (q: string) => stage.current!.querySelector<HTMLElement>(q)!;
    const night = get(".as-night"), shade = get(".as-dusk-shade"), room = get(".as-dusk-room"), thanks = get(".as-thanks"), page = get(".as-last-page"), lines = [...stage.current.querySelectorAll<SVGPathElement>(".as-together path")];
    const stop = held(reel.current, stage.current, {
      content: get(".as-dusk-words"),
      draw: (at) => {
        const dark = ease(-0.42, 0.42, at), back = ease(-1, 0.75, at);
        room.style.transform = `scale(${mix(1.24, 1, back).toFixed(4)})`;
        night.style.opacity = dark.toFixed(3);
        shade.style.opacity = dark.toFixed(3);
        write(thanks, span(-0.02, 0.78, at));
        const t = ease(0.12, 0.8, at);
        lines.forEach((path, i) => path.setAttribute("d", line(LINES[i], t)));
        page.style.transform = `translate3d(0, ${(mix(46, 0, back)).toFixed(1)}%, 0) rotate(${mix(-9, -3, back).toFixed(2)}deg)`;
        page.style.opacity = clamp((at + 0.7) * 3).toFixed(3);
      },
    });
    return () => {
      stop();
      write(thanks, 1);
      for (const el of [night, shade, room, page]) for (const p of ["opacity", "transform"]) el.style.removeProperty(p);
      lines.forEach((path, i) => path.setAttribute("d", line(LINES[i], 1)));
    };
  }, [opened, reduced]);

  return (
    <div ref={reel} data-film={reduced ? undefined : ""} className="as-scene as-dusk">
      <section ref={stage} aria-label="សូមអរគុណ · Thank you" className="as-stage as-geo as-dusk-stage">
        <span aria-hidden className="as-dusk-room"><Room /><Room night /></span>
        <span aria-hidden className="as-dusk-shade" />
        <div className="as-dusk-words">
          <div className="as-thanks">
            {children}
            <svg aria-hidden viewBox="0 0 300 26" preserveAspectRatio="none" fill="none" stroke="currentColor" className="as-together as-lift">
              {LINES.map((y, i) => <path key={y} d={line(y, 1)} vectorEffect="non-scaling-stroke" opacity={i === 2 ? 0.95 : 0.6} />)}
            </svg>
            {words}
          </div>
          <div aria-hidden className="as-last-page as-paper">
            <span className="absolute inset-x-[8%] top-[13%] block space-y-[9%]">{[0, 1, 2].map((i) => <Staff key={i} gap={5} className="opacity-55" />)}</span>
            <span data-leaf-stop="end" data-leaf-in="0.96" className="as-last-leaf"><Leaf kind="copper" large /></span>
          </div>
        </div>
      </section>
      <div className="as-run" />
    </div>
  );
}
