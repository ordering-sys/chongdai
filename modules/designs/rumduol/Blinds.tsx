"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { drawn, ease, going, viewOf, wind } from "./film";
import { usePhotographs, type Shot } from "./Photographs";
import { Print } from "./Print";
import { Rod } from "./text";
import { scroller } from "./watch";

/** Where in a window's trip across the screen its blind sets off and is fully up; the next one in the same row follows a little later. */
const LIFT = { from: 0.15, to: 0.33, next: 0.025 };

/**
 * One window: a print fixed on its mat, and a bamboo blind in front of it. One value moves all of it:
 * the slats, their cords and the rail go up together behind the roller at the top, never squeezed,
 * while the gathered part comes out under the roller and the rail's shadow grows short.
 */
function Window({ shot, index, r, row, onShape, enlarge }: { shot: Shot; index: number; r: number; row: { sum: number; n: number; at: number }; onShape: (r: number) => void; enlarge: (i: number) => void }) {
  const box = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  useEffect(() => {
    const el = box.current;
    if (!el || reduced) return;
    const q = (s: string) => el.querySelector(s);
    const films = [
      // How far the blind hangs down: its own length, less the little that stays under the roller.
      wind(q(".rd-fall"), [{ transform: "translate3d(0, 0%, 0)" }, { transform: "translate3d(0, -100%, 0)" }]),
      wind(q(".rd-gather"), [{ transform: "translate3d(0, -100%, 0)" }, { transform: "none" }]),
      wind(q(".rd-cast"), drawn((u) => ({ transform: `scaleY(${(1 - 0.72 * u).toFixed(3)})`, opacity: 1 - 0.45 * u }), 20)),
      wind(q(".rd-slats > i"), [{ transform: "translate3d(-24%, 0, 0)" }, { transform: "translate3d(24%, 0, 0)" }]),
    ];
    let from = LIFT.from, to = LIFT.to;
    const stop = going(el, { from: 1, to: 0 }, {
      lag: 70,
      measure: () => {
        const view = viewOf(el), trip = view + el.getBoundingClientRect().height, root = scroller(el) ?? document.documentElement;
        const top = el.getBoundingClientRect().top - (root === document.documentElement ? 0 : root.getBoundingClientRect().top);
        // On a short page the last window may never travel so far: its blind is up before the page ends.
        // A preview may be drawn smaller; its scroll distances are not.
        const shrunk = root === document.documentElement ? 1 : view / root.clientHeight;
        const reach = (view - top + (root.scrollHeight - root.clientHeight - root.scrollTop) * shrunk) / trip;
        to = Math.min(LIFT.to + LIFT.next * row.at, reach * 0.92);
        from = Math.min(LIFT.from + LIFT.next * row.at, to * 0.45);
      },
      draw: (at) => { const up = ease(from, to, at); for (const f of films) f.to(up); },
    });
    return () => { stop(); for (const f of films) f.end(); };
  }, [reduced, row.at]);
  return (
    <div ref={box} className="rd-window" style={{ "--r": r.toFixed(4), "--sum": row.sum.toFixed(4), "--n": row.n } as CSSProperties}>
      <span aria-hidden className="rd-beam" />
      <button type="button" onClick={() => enlarge(index)} className="rd-open rd-view"><Print src={shot.src} alt={shot.alt} onShape={onShape} /></button>
      <span aria-hidden className="rd-blind">
        <span className="rd-fall"><span className="rd-cast" /><span className="rd-slats"><i /></span><Rod rail /></span>
        <span className="rd-gather" />
      </span>
      <Rod />
    </div>
  );
}

/** A wide photograph has a row to itself; upright ones stand up to three in a row, in the host's order. */
function rowsOf(shapes: number[]) {
  const rows: number[][] = [];
  let open = false;
  shapes.forEach((r, i) => {
    const wide = r > 1.15;
    if (open && !wide && rows.at(-1)!.length < 3) rows.at(-1)!.push(i);
    else rows.push([i]);
    open = !wide;
  });
  return shapes.map((_, i) => { const row = rows.find((g) => g.includes(i))!; return { sum: row.reduce((s, k) => s + shapes[k], 0), n: row.length, at: row.indexOf(i) }; });
}

/**
 * "The Bamboo Blinds": the photographs as views along a veranda, each behind its own blind, in
 * ordinary page flow. A strip of the picture shows under the rail as a window arrives (0–15 % of its
 * way across the screen), the blind goes up (15–38 %), and the print stays whole and still until it
 * has gone by. Every height is worked out from the page's place alone, so a blind stands still
 * wherever the guest stops, and comes down again only as its window leaves by the bottom.
 */
export function Blinds() {
  const { shots, enlarge } = usePhotographs();
  const [shapes, setShapes] = useState<Record<string, number>>({});
  if (!shots.length) return null;
  const ratios = shots.map((s) => shapes[s.id] ?? 0.8), rows = rowsOf(ratios);
  return (
    <div className="rd-veranda">
      {shots.map((s, i) => <Window key={s.id} shot={s} index={i} r={ratios[i]} row={rows[i]} enlarge={enlarge} onShape={(r) => setShapes((old) => (old[s.id] === r ? old : { ...old, [s.id]: r }))} />)}
    </div>
  );
}
