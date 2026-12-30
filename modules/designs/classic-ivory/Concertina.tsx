"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { clamp, drawn, ease, going, viewOf, wind } from "./film";
import { Mount } from "./Mount";
import { usePhotographs, type Shot } from "./Photographs";
import { Print } from "./Print";

/** One panel of the strip, its narrow ivory hinge, and the rest of the strip hanging from it. */
function Fold({ shots, at, enlarge }: { shots: Shot[]; at: number; enlarge: (i: number) => void }) {
  const shot = shots[at];
  return (
    <>
      <div className="ci-panel">
        <button type="button" onClick={() => enlarge(at)} className="ci-open">{shots.length === 1 ? <Mount><Print src={shot.src} alt={shot.alt} /></Mount> : <Print src={shot.src} alt={shot.alt} />}</button>
        <span aria-hidden className="ci-shade" />
      </div>
      {at < shots.length - 1 && (
        <div className="ci-rest">
          <span aria-hidden className="ci-hinge"><i /><i /></span>
          <div className="ci-hang"><Fold shots={shots} at={at + 1} enlarge={enlarge} /></div>
        </div>
      )}
    </>
  );
}

/** How much of a joint's stretch of scrolling is over when its panel lies level. The rest of it is a rest. */
const LEVEL = 0.62;

/**
 * "The Concertina": the photographs on one folded strip, in the host's order and in their own shapes.
 * The first lies whole as the guest arrives. As they go on, the next panel's edge comes out from
 * underneath it (0–20%), the hinge between them opens and its shadow shortens (20–40%), and the
 * photograph lies level and clear (from about 60%) until the seam after it is reached. Every joint
 * is worked out from the page's place alone, so the strip stands still wherever the guest stops and
 * folds back along the same creases on the way up.
 *
 * The strip is in ordinary page flow at its full, open length: folding only moves it, so nothing
 * below it shifts. The creases are in the white hinges and never cross a photograph; each panel only
 * leans a few degrees as it comes, one way and then the other, and stays inside the strip's width.
 */
export function Concertina() {
  const { shots, enlarge } = usePhotographs();
  const box = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const ids = shots.map((s) => s.id).join();
  useEffect(() => {
    const el = box.current;
    if (!el || reduced) return;
    const panels = [...el.querySelectorAll<HTMLElement>(".ci-panel")], rests = [...el.querySelectorAll<HTMLElement>(".ci-rest")];
    if (!rests.length) return;
    let joints: { start: number; span: number; films: ReturnType<typeof wind>[] }[] = [], view = 0, whole = 0, sizes = "";
    const clear = () => { for (const j of joints) for (const f of j.films) f.end(); };
    const stop = going(el, { from: 1, to: 0 }, {
      lag: 80,
      measure: () => {
        whole = el.offsetHeight;
        // In the letter's own pixels: a preview may draw it smaller.
        view = viewOf(el) / (el.getBoundingClientRect().height / (whole || 1) || 1);
        const tall = panels.map((p) => p.offsetHeight), now = [view, ...tall].join();
        if (now === sizes) return;
        sizes = now;
        clear();
        let y = 0;
        joints = rests.map((rest, i) => {
          const hinge = rest.firstElementChild as HTMLElement, gap = hinge.offsetHeight, next = tall[i + 1], way = i % 2 ? 1 : -1;
          y += tall[i];
          // Tucked wholly under the panel before it, or as far as that one is long.
          const tuck = Math.min(next + gap, tall[i]);
          const open = (q: number) => 0.1 + 0.9 * ease(0.22, 0.52, q);
          const films = [
            wind(rest, drawn((q) => ({ transform: `translate3d(0, ${(-tuck * (1 - ease(0, LEVEL, q))).toFixed(2)}px, 0)` }), 60)),
            wind(hinge, drawn((q) => ({ transform: `scaleY(${open(q).toFixed(4)})` }), 60)),
            wind(rest.lastElementChild, drawn((q) => ({ transform: `translate3d(0, ${(-gap * (1 - open(q))).toFixed(2)}px, 0)` }), 60)),
            wind(panels[i + 1], drawn((q) => { const k = 1 - ease(0.1, LEVEL, q); return { transform: k ? `scale(${(1 - 0.055 * k).toFixed(4)}) perspective(${next * 3}px) rotateX(${(9 * way * k).toFixed(3)}deg)` : "none" }; }, 60)),
            wind(panels[i + 1].querySelector(".ci-shade"), drawn((q) => ({ opacity: 1 - ease(0.15, LEVEL, q) }), 60)),
            ...[...hinge.children].map((face, n) => wind(face, drawn((q) => ({ opacity: (n ? 1 : 0.62) - (n ? 0.72 : 0.4) * ease(0.3, LEVEL, q) }), 60))),
          ];
          const joint = { start: y, span: clamp((next + gap - view * 0.04) / LEVEL, view * 0.3, view * 1.1), films };
          y += gap;
          return joint;
        });
      },
      draw: (at) => {
        const top = view - at * (view + whole);
        for (const { start, span, films } of joints) {
          const q = clamp((view * 0.86 - top - start) / span);
          for (const f of films) f.to(q);
        }
      },
    });
    return () => { stop(); clear(); };
  }, [reduced, ids]);

  if (!shots.length) return null;
  return <div ref={box} className="ci-strip" data-one={shots.length === 1 || undefined}><Fold shots={shots} at={0} enlarge={enlarge} /></div>;
}
