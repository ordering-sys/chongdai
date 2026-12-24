"use client";

import { useContext, useEffect, useRef } from "react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { DoorsOpenContext } from "@/modules/guest/components/reveal";
import { Leaf } from "./art";
import { ease, mix, scene } from "./film";

/** The flying leaf's own width (scene.css). */
const SIZE = 120;
type Stop = { el: HTMLElement; size: number; turn: number; from: number; to: number };

/**
 * "The Copper Leaf": the leaf that settles beside the dahlia when the page opens goes with the
 * guest through the whole invitation. It lifts off as they leave a place, drifts down the edge
 * of the page and lands on the next one, and at the end it is the last leaf, on the last page.
 * Scrolling up, it flies back the same way.
 *
 * Its places are the elements marked `data-leaf-stop`. While it lies on one, that place's own
 * leaf is shown (it is part of the page, so it can't tremble against it); this one is only
 * there in the air. Places inside a held scene say with `data-leaf-in` / `data-leaf-out` at
 * which moment of the scene the leaf arrives and leaves.
 */
export function Traveller() {
  const air = useRef<HTMLDivElement>(null);
  const opened = useContext(DoorsOpenContext);
  const reduced = useReducedMotion();

  useEffect(() => {
    const page = air.current?.closest<HTMLElement>(".as-page"), leaf = air.current?.querySelector<HTMLElement>(".as-leaf");
    if (!page || !leaf || !opened || reduced) return;
    let stops: Stop[] = [], seen: number[][] = [], w = 390, h = 700, view = 700, margin = 0, scale = 1, phone = true, here = "";

    const settle = (name: string) => {
      if (here === name) return;
      here = name;
      page.dataset.leafAt = name;
      for (const s of stops) s.el.toggleAttribute("data-here", s.el.dataset.leafStop === name);
    };

    const measure = () => {
      const top = page.getBoundingClientRect().top, sky = air.current!.firstElementChild as HTMLElement, box = sky.getBoundingClientRect(), zoom = box.height / (sky.offsetHeight || 1);
      w = sky.offsetWidth;
      h = box.height;
      view = sky.offsetHeight;
      // Beside the words: the page's own edge on a phone, the edge of what is written on a computer.
      phone = w < 700;
      margin = phone ? -4 : Math.max(26, (w - 1160) / 2);
      stops = [...page.querySelectorAll<HTMLElement>("[data-leaf-stop]")].flatMap((el) => {
        if (!el.offsetWidth) return [];
        const r = el.getBoundingClientRect(), stage = el.closest<HTMLElement>("[data-film] > .as-stage"), reel = stage?.parentElement;
        const stop = { el, size: el.offsetWidth, turn: parseFloat(getComputedStyle(el).getPropertyValue("--turn")) || 0 };
        const { leafIn, leafOut } = el.dataset;
        if (stage && reel) {
          const box = reel.getBoundingClientRect(), start = box.top - top, end = start + box.height - stage.getBoundingClientRect().height;
          const y = r.top + r.height / 2 - stage.getBoundingClientRect().top;
          return [{ ...stop, from: start + (leafIn ? parseFloat(leafIn) : -0.02) * h, to: leafOut ? start + parseFloat(leafOut) * h : end + Math.max(0, y - 0.34 * h) }];
        }
        const y = r.top + r.height / 2 - top;
        return [{ ...stop, from: y - 0.7 * h, to: y - 0.3 * h }];
      });
      // Two places close together: it leaves the first early enough to reach the second.
      for (let i = 0; i + 1 < stops.length; i++) stops[i].to = Math.min(stops[i].to, stops[i + 1].from - 0.4 * h);
      scale = zoom;
      here = "";
    };

    /** Where the places are on the screen now: some of them move while the page stands still. */
    const look = () => {
      const box = air.current!.firstElementChild!.getBoundingClientRect();
      seen = stops.map(({ el }) => { const r = el.getBoundingClientRect(); return [(r.left + r.width / 2 - box.left) / scale, (r.top + r.height / 2 - box.top) / scale]; });
    };

    const draw = (at: number) => {
      const s = at * h;
      let i = 0;
      while (i + 1 < stops.length && s >= stops[i + 1].from) i++;
      const a = stops[i], b = stops[i + 1];
      if (!a) return;
      if (s <= a.to || !b) {
        settle(a.el.dataset.leafStop!);
        leaf.style.visibility = "hidden";
        return;
      }
      settle("air");
      const t = (s - a.to) / (b.from - a.to), far = (b.from - a.to) / h, [ax, ay] = seen[i] ?? [0, 0], [bx, by] = seen[i + 1] ?? [0, 0];
      // On a long way it keeps to the side of the page between the two places.
      const side = i % 2 ? -1 : 1, edge = side > 0 ? w - margin : margin;
      const up = Math.min(0.42, 0.34 / far), leaving = 1 - ease(0, up, t), landing = ease(1 - up, 1, t), free = Math.sin(Math.PI * t) ** 0.6;
      const wave = far * 4.4 * t;
      const x = mix(mix(edge - side * 8 + Math.sin(wave) * (phone ? 8 : 26), ax, leaving), bx, landing);
      const y = mix(mix((0.26 + 0.42 * t + 0.05 * Math.sin(wave * 1.4)) * view, ay, leaving), by, landing);
      const size = (mix(a.size, b.size, ease(0.1, 0.9, t)) * (1 + (phone ? 0.08 : 0.35) * free)) / SIZE;
      const turn = mix(a.turn, b.turn + side * 360 * Math.max(1, Math.round(far / 2)), ease(0, 1, t));
      leaf.style.visibility = "visible";
      leaf.style.transform = `translate3d(${(x - SIZE / 2).toFixed(1)}px, ${(y - SIZE / 2 / 0.89).toFixed(1)}px, 0) rotateX(${(Math.sin(wave * 2.1 + 0.6) * 58 * free).toFixed(1)}deg) rotateY(${(Math.sin(wave * 1.5) * 64 * free).toFixed(1)}deg) rotate(${turn.toFixed(1)}deg) scale(${size.toFixed(3)})`;
    };

    const stop = scene(page, (root) => {
      look();
      return -(page.getBoundingClientRect().top - (root ? root.getBoundingClientRect().top + root.clientTop : 0)) / h;
    }, { measure, draw, lag: 190 }, [page]);
    return () => {
      stop();
      leaf.style.visibility = "hidden";
      delete page.dataset.leafAt;
      for (const el of page.querySelectorAll("[data-here]")) el.removeAttribute("data-here");
    };
  }, [opened, reduced]);

  return <div ref={air} aria-hidden className="as-air"><span><Leaf kind="copper" large lazy={false} shadow={false} /></span></div>;
}
