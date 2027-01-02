"use client";
/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */

import { useEffect, useRef, type CSSProperties } from "react";
import { ART } from "./palette";
import { BUNCHES, pose, TALL, TIMES, type Side } from "./pose";

const SIDES: Side[] = ["left", "right"];
const at = ([x, y]: readonly [number, number]) => `translate3d(${x.toFixed(2)}%, ${((y / TALL) * 100).toFixed(2)}%, 0)`;
const turn = (deg: number) => `rotate(${deg.toFixed(2)}deg)`;

/** Plays `frames` evenly over the opening and stays there. */
const play = (el: Element | null, frames: Keyframe[]) => el?.animate(frames, { duration: TIMES.end, fill: "forwards" });
const moments = Array.from({ length: 101 }, (_, i) => (i / 100) * TIMES.end);

/** Loose balloons let go from inside the basket: `x` and `w` in hundredths of the basket's width, `d` and `t` the delay and the way up (s), `r` the lean. */
const LOOSE = [
  { art: "b-pink", x: 30, w: 24, d: 0.3, t: 1.5, r: -9 },
  { art: "b-mint", x: 64, w: 20, d: 0.42, t: 1.6, r: 8 },
  { art: "b-lemon", x: 50, w: 30, d: 0.56, t: 1.45, r: 4 },
  { art: "b-blue", x: 16, w: 22, d: 0.72, t: 1.5, r: 7 },
  { art: "b-coral", x: 78, w: 27, d: 0.8, t: 1.4, r: -8 },
  { art: "b-pink", x: 42, w: 19, d: 0.95, t: 1.45, r: 9 },
  { art: "b-white", x: 66, w: 23, d: 1.08, t: 1.35, r: -5 },
] as const;

/** The flock that flies up past the guest once the loop lets go; the name comes up behind it. */
export const Flock = () => (
  <span aria-hidden className="bs-flock">
    {LOOSE.map((b, i) => (
      <span
        key={i}
        style={
          {
            "--x": b.x,
            "--w": b.w,
            "--d": `${b.d}s`,
            "--t": `${b.t}s`,
            "--r": `${b.r}deg`,
            "--k": b.r,
          } as CSSProperties
        }
      >
        <img src={ART[b.art]} alt="" decoding="async" />
        <i />
      </span>
    ))}
  </span>
);

/** The balloons themselves. `t`: how they stand when nothing plays; `rising`: the tap has come. */
export function Balloons({ t, rising }: { t: number; rising?: boolean }) {
  const box = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = box.current;
    if (!el || !rising) return;
    const runs = SIDES.flatMap((side) => {
      const all = moments.map((m) => pose(side, m)),
        bunch = el.querySelector(`.bs-bunch[data-side="${side}"]`);
      return [
        play(
          bunch,
          all.map((p) => ({ transform: at(p.knot) })),
        ),
        ...[...(bunch?.children ?? [])].map((b, i) =>
          play(
            b,
            all.map((p) => ({ transform: turn(p.turns[i]) })),
          ),
        ),
      ];
    });
    return () => {
      for (const r of runs) r?.cancel();
    };
  }, [rising]);
  return (
    <span ref={box} aria-hidden className="bs-balloons">
      {SIDES.map((side) => {
        const p = pose(side, t);
        return (
          <span key={side} data-side={side} className="bs-lean">
            <span data-side={side} className="bs-bunch" style={{ transform: at(p.knot) }}>
              {BUNCHES[side].balloons.map((b, i) => (
                <span
                  key={i}
                  className="bs-balloon"
                  style={
                    { "--s": b.string, "--w": b.size, "--n": b.neck, transform: turn(p.turns[i]) } as CSSProperties
                  }
                >
                  <i />
                  <img src={ART[b.art]} alt="" decoding="async" />
                </span>
              ))}
            </span>
          </span>
        );
      })}
    </span>
  );
}

/** The cords, their beads, and the front of each brass eye over them. */
export function Cords({ t, rising }: { t: number; rising?: boolean }) {
  const box = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = box.current;
    if (!el || !rising) return;
    const runs: (Animation | undefined)[] = [];
    const lines = SIDES.map((side) => {
      runs.push(
        play(
          el.querySelector(`.bs-bead[data-side="${side}"]`),
          moments.map((m) => ({ transform: at([BUNCHES[side].eye[0], pose(side, m).bead]) })),
        ),
      );
      return { side, cord: el.querySelector(`[data-cord="${side}"]`), tail: el.querySelector(`[data-tail="${side}"]`) };
    });
    let id = 0;
    // The lines follow the beads' own clock, so the two can't come apart.
    const draw = () => {
      const now = Math.min(TIMES.end, Number(runs[0]?.currentTime ?? TIMES.end));
      for (const l of lines) {
        const p = pose(l.side, now);
        l.cord?.setAttribute("d", p.cord);
        l.tail?.setAttribute("d", p.tail);
      }
      if (now < TIMES.end) id = requestAnimationFrame(draw);
    };
    id = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(id);
      for (const r of runs) r?.cancel();
    };
  }, [rising]);
  return (
    <span ref={box} aria-hidden className="bs-cords">
      <svg viewBox={`0 0 100 ${TALL}`}>
        {SIDES.map((side) => {
          const p = pose(side, t);
          return (
            <g key={side}>
              <path data-tail={side} d={p.tail} />
              <path data-cord={side} d={p.cord} className="bs-lean" data-side={side} />
            </g>
          );
        })}
      </svg>
      {SIDES.map((side) => (
        <span
          key={side}
          data-side={side}
          className="bs-bead"
          style={{ transform: at([BUNCHES[side].eye[0], pose(side, t).bead]) }}
        >
          <img src={ART.bead} alt="" />
        </span>
      ))}
      <img src={ART.eyel} alt="" className="bs-piece bs-eye-front" data-piece="eyel" />
      <img src={ART.eyer} alt="" className="bs-piece bs-eye-front" data-piece="eyer" />
    </span>
  );
}
