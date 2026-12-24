"use client";

import { useContext, useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { DoorsOpenContext } from "@/modules/guest/components/reveal";
import { Leaf } from "./art";
import { clamp, ease, held, span } from "./film";
import { ART, type LeafKind } from "./palette";
import { write } from "./Reveal";
import { avenue, AVENUE } from "./walk-gl";
import "./walk.css";

/** How far down the avenue the guest walks, in eye heights, and in how many steps. */
const WAY = 7.4, STEPS = 9;
/** Leaves coming down between the trees: where in the avenue, and how large. */
const FALLING: { kind: LeafKind; x: number; y: number; z: number; w: number; t: number }[] = [
  { kind: "gold", x: -0.7, y: -1.1, z: 3.2, w: 0.2, t: 40 }, { kind: "amber", x: 0.75, y: -0.9, z: 4.1, w: 0.22, t: 200 },
  { kind: "copper", x: 0.35, y: -1.5, z: 5.4, w: 0.2, t: 310 }, { kind: "gold", x: -1.3, y: -1.7, z: 6.3, w: 0.24, t: 120 },
  { kind: "oxblood", x: 0.95, y: -1.9, z: 7.2, w: 0.2, t: 20 }, { kind: "amber", x: -0.5, y: -2, z: 8, w: 0.22, t: 260 },
  { kind: "gold", x: 0.6, y: -2.3, z: 8.9, w: 0.22, t: 170 },
];

/**
 * A walk down the avenue outside the window: the trees pass on both sides, leaves come down
 * between them, and the light at its end grows until it is the paper the date is written on.
 * The date is `children`. Where the browser can't paint the walk (walk-gl.ts) the photograph
 * itself comes closer; without motion it is a picture over the date.
 */
export function Walk({ children, label }: { children: ReactNode; label: string }) {
  const reel = useRef<HTMLDivElement>(null), stage = useRef<HTMLElement>(null);
  const opened = useContext(DoorsOpenContext);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (!reel.current || !stage.current || !opened || reduced) return;
    const get = <T extends HTMLElement>(q: string) => stage.current!.querySelector<T>(q)!;
    const view = get(".as-walk-view"), photo = get<HTMLImageElement>("img"), edge = get(".as-walk-edge"), date = get(".as-walk-date"), leaves = [...stage.current.querySelectorAll<HTMLElement>(".as-walk-leaf")];
    let w = 390, h = 844, end: [number, number] = [0, 0], px = 900, start = 0, dpr = 2, at = -1, over = false;
    let paint: ReturnType<typeof avenue> = null;

    const draw = (now: number) => {
      at = now;
      const gone = ease(-0.75, 1.12, now) * 0.55 + span(-0.75, 1.12, now) * 0.45, light = ease(0.42, 1.06, now), foot = gone * STEPS * Math.PI;
      const eye: [number, number, number] = [0.05 * Math.sin(foot / 2), 0.02 * Math.abs(Math.sin(foot)), start + WAY * gone];
      const seen = light < 1;
      view.style.visibility = seen ? "" : "hidden";
      if (seen) {
        if (paint) paint.draw({ end, px, eye, light }, dpr);
        else {
          photo.style.transform = `scale(${1 + 1.5 * gone})`;
          photo.style.opacity = `${1 - light}`;
        }
      }
      edge.style.opacity = `${1 - ease(-0.4, 0.06, now)}`;
      leaves.forEach((leaf, i) => {
        const l = FALLING[i], z = l.z + start - eye[2], near = px / z, y = l.y + 1.9 * gone + 0.12 * Math.sin(gone * 9 + i);
        const show = z > 0.42 && light < 0.98;
        leaf.style.visibility = show ? "visible" : "hidden";
        if (!show) return;
        const x = l.x + 0.16 * Math.sin(gone * 7 + i * 2);
        leaf.style.opacity = `${clamp((z - 0.42) * 3) * clamp((1 - light) * 2.4)}`;
        leaf.style.transform = `translate3d(${(end[0] + (x - eye[0]) * near).toFixed(1)}px, ${(end[1] + (y - eye[1]) * near).toFixed(1)}px, 0) translate(-50%, -50%) rotateX(${(Math.sin(gone * 10 + i * 2) * 58).toFixed(1)}deg) rotateY(${(Math.sin(gone * 8 + i) * 54).toFixed(1)}deg) rotate(${(l.t + gone * 300).toFixed(1)}deg) scale(${((l.w * near) / 160).toFixed(3)})`;
      });
      write(date, span(0.76, 1.4, now));
      date.style.visibility = now > 0.76 ? "" : "hidden";
    };

    const stop = held(reel.current, stage.current, {
      measure: () => {
        w = view.clientWidth;
        h = view.clientHeight;
        // Large enough that the photo fills the screen's height. On a wide screen the walk begins further in, where the trees reach its sides.
        end = [w * (w > h ? 0.485 : 0.5), h * 0.585];
        px = Math.max(end[1] / AVENUE.y, (h - end[1]) / (1 - AVENUE.y), (w * 0.62) / AVENUE.shape) * 1.01;
        start = Math.max(0, AVENUE.left * (2.98 - px / end[0]), AVENUE.right * (2.2 - px / (w - end[0])));
        dpr = Math.min(window.devicePixelRatio || 1, 2, Math.sqrt(3.2e6 / (w * h)));
      },
      draw,
    });
    const ready = () => {
      if (over || !photo.naturalWidth) return;
      paint = avenue(view, photo);
      if (!paint) return;
      photo.style.visibility = "hidden";
      paint.canvas.addEventListener("webglcontextlost", (e) => { e.preventDefault(); paint?.canvas.remove(); paint = null; photo.style.visibility = ""; }, { once: true });
      draw(at);
    };
    // Not before the photo is there; it is only fetched when the avenue comes near.
    if (photo.complete) ready();
    else photo.addEventListener("load", ready, { once: true });
    return () => {
      over = true;
      stop();
      photo.removeEventListener("load", ready);
      paint?.end();
      write(date, 1);
      for (const el of [view, photo, edge, date, ...leaves]) for (const p of ["visibility", "opacity", "transform"]) el.style.removeProperty(p);
    };
  }, [opened, reduced]);

  return (
    <div ref={reel} data-film={reduced ? undefined : ""} className="as-scene as-walk">
      <section ref={stage} aria-labelledby={label} className="as-stage as-walk-stage as-paper">
        <div aria-hidden className="as-walk-view">
          <picture>
            <source type="image/avif" srcSet={ART.avenue.avif} />
            <img src={ART.avenue.src} alt="" loading="lazy" decoding="async" />
          </picture>
        </div>
        {!reduced && FALLING.map((l, i) => <Leaf key={i} kind={l.kind} shadow={false} large={l.z < 5} className="as-walk-leaf" style={{ "--w": "160px" } as CSSProperties} />)}
        <span aria-hidden className="as-walk-edge" />
        <div className="as-walk-date">{children}</div>
      </section>
      <div className="as-run" />
    </div>
  );
}
