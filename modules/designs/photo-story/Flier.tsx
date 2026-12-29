"use client";
/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */

import { useEffect, useRef } from "react";
import { cn } from "@/lib/cn";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { going, wind } from "./film";
import { ART } from "./palette";
import "./Flier.css";

type Kind = "lime" | "emerald";

/** A real butterfly: one photographed wing, its mirror and the body, folded at the body by Flier.css. `resting` opens and closes its wings slowly. */
export function Butterfly({ kind, resting, className }: { kind: Kind; resting?: boolean; className?: string }) {
  const wing = ART[`${kind}Wing`], size = kind === "lime" ? 396 : 522;
  return (
    <span aria-hidden className={cn("jg-fly", className)} data-kind={kind} data-resting={resting || undefined}>
      <span className="jg-fly-body">
        <img src={wing} width={260} height={size} alt="" /><img src={wing} width={260} height={size} alt="" data-side="right" /><img src={ART[`${kind}Body`]} width={520} height={size} alt="" />
      </span>
    </span>
  );
}

/** A real honeybee, hovering; its beating wings are only a blur, as they are to the eye. */
export const Bee = ({ className }: { className?: string }) => <span aria-hidden className={cn("jg-bee", className)}><i /><i /><img src={ART.bee} width={240} height={180} alt="" /></span>;

type Point = [x: number, y: number];
/** A smooth line through all the points (Catmull-Rom), at `t` from 0 to 1. */
function along(points: Point[], t: number): Point {
  const last = points.length - 1, at = Math.min(t * last, last - 1e-6), i = Math.floor(at), u = at - i;
  const [a, b, c, d] = [-1, 0, 1, 2].map((k) => points[Math.min(last, Math.max(0, i + k))]);
  return [0, 1].map((k) => 0.5 * (2 * b[k] + (c[k] - a[k]) * u + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * u * u + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * u * u * u)) as Point;
}

/**
 * A butterfly that crosses a scene with the guest's own scrolling. `path` holds places in hundredths
 * of the column's width, from the scene's upper left. It looks where it is going, also when the
 * guest scrolls back up. `rest`: it sits on its first or last place, wings slowly opening.
 * `tall`: the scene is taller than the screen and `path` belongs to a layer that stays on it.
 */
export function Flight({ kind, path, rest, size, className }: { kind: Kind; path: Point[]; rest?: "start" | "end"; size?: number; className?: string }) {
  const layer = useRef<HTMLSpanElement>(null);
  const reduced = useReducedMotion();
  useEffect(() => {
    const el = layer.current, scene = el?.closest<HTMLElement>("[data-air]"), mover = el?.firstElementChild as HTMLElement | null;
    if (!el || !scene || !mover || reduced) return;
    const turn = mover.firstElementChild!, fly = turn.querySelector(".jg-fly")!;
    const frames = Array.from({ length: 49 }, (_, i) => {
      const t = i / 48, [x, y] = along(path, t), [x0, y0] = along(path, Math.max(0, t - 0.03)), [x1, y1] = along(path, Math.min(1, t + 0.03));
      return { x, y, a: (Math.atan2(x1 - x0, y0 - y1) * 180) / Math.PI };
    });
    // Turning always goes the short way round.
    for (let i = 1; i < frames.length; i++) while (Math.abs(frames[i].a - frames[i - 1].a) > 180) frames[i].a += frames[i].a < frames[i - 1].a ? 360 : -360;
    const move = wind(mover, frames.map(({ x, y }) => ({ transform: `translate3d(${x}cqw, ${y}cqw, 0)` })));
    const head = wind(turn, frames.map(({ a }) => ({ transform: `rotate(${a}deg)` })));
    let was = -1;
    const range = rest === "start" ? { from: 0.02, to: 0.02 } : rest === "end" ? { from: 0.8, to: 1.02 } : { from: 1, to: 0 };
    const stop = going(scene, range, {
      lag: 260,
      draw: (at, goal) => {
        move.to(at); head.to(at);
        const sits = rest === "start" ? at < 0.012 : rest === "end" ? at > 0.988 : false;
        fly.toggleAttribute("data-resting", sits);
        if (Math.abs(goal - at) > 0.004) mover.toggleAttribute("data-back", goal < at && was >= 0);
        if (sits) mover.removeAttribute("data-back");
        was = at;
      },
    });
    el.setAttribute("data-on", "");
    const seen = new IntersectionObserver(([e]) => el.toggleAttribute("data-away", !e.isIntersecting), { rootMargin: "10% 0px" });
    seen.observe(scene);
    return () => { stop(); move.end(); head.end(); seen.disconnect(); el.removeAttribute("data-on"); };
  }, [path, reduced, rest]);
  const [x, y] = rest === "end" ? path[path.length - 1] : path[0];
  return (
    <span ref={layer} aria-hidden className={cn("jg-flight", className)} data-rest={rest}>
      <span className="jg-flight-at" style={{ transform: `translate3d(${x}cqw, ${y}cqw, 0)`, width: size }}><span className="jg-flight-turn"><span className="jg-flight-back"><Butterfly kind={kind} resting /></span></span></span>
    </span>
  );
}
