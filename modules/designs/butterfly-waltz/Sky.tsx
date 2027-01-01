"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { Butterfly } from "./Butterfly";
import { clamp, drawn, ease, going, roomFor, wind } from "./film";
import { MEADOW } from "./palette";
import { whileSeen } from "./quiet";
import { along, facing, turns, type Point } from "./flight";

/** Where the pair fly while the page goes by: hundredths of the column's width and of the screen's height. They go from side to side in the open air between the sheets, and behind the sheets. */
const LEAD: Point[] = [[112, 18], [78, 34], [22, 20], [-6, 46], [30, 62], [84, 44], [104, 24], [66, 14], [12, 32], [-4, 64], [46, 74], [94, 52], [88, 24], [40, 16], [6, 40], [34, 70], [90, 62], [108, 34], [60, 22], [14, 30], [20, 58], [70, 66], [112, 40]];
/** The companion keeps its own line, a little behind and never the same distance away. */
const BEHIND = 0.011;

const STEPS = 260;
/** The place and the turn (head first) at every step of a path, without ever spinning round. */
function flight(shift: number, tall: number) {
  const wave = (t: number): Point => { const [x, y] = along(LEAD, t - shift); return shift ? [x + 9 * Math.sin(t * 47), y + 7 * Math.cos(t * 39)] : [x, y]; };
  const heads = turns(wave, STEPS, tall);
  return {
    move: drawn((t) => { const [x, y] = wave(t); return { transform: `translate3d(${x.toFixed(2)}cqw, calc(var(--ph) * ${(y / 100).toFixed(4)}), 0)` }; }, STEPS),
    turn: drawn((t) => ({ transform: `rotate(${heads[Math.round(t * STEPS)].toFixed(1)}deg)` }), STEPS),
  };
}

const Light = ({ of, eager }: { of: keyof typeof MEADOW; eager?: boolean }) => (
  <picture className="bw-light" data-light={of}>
    <source media="(min-width: 760px) and (max-height: 480px)" srcSet={MEADOW[of].wide} />
    <img src={MEADOW[of].tall} alt="" loading={eager ? undefined : "lazy"} fetchPriority={eager ? "high" : undefined} />
  </picture>
);

/**
 * The air the whole page lies in: one meadow that stays while the sheets go by, and its light. Morning turns to
 * midday while the date passes and to a golden afternoon while the venue does; only the place on the page decides,
 * so scrolling back brings the morning again. The two butterflies lead the way here, behind every sheet,
 * so no wing ever crosses a word. They face the way they fly, also going back up.
 */
export function Sky() {
  const box = useRef<HTMLDivElement>(null), reduced = useReducedMotion();
  useEffect(() => {
    const el = box.current, page = el?.parentElement;
    if (!el || !page) return;
    const find = (name: string) => page.querySelector<HTMLElement>(name);
    // The column's own air, and the wide meadow round it on tablets and computers (Backdrop.tsx).
    const light = (of: string) => [el.querySelector(`[data-light="${of}"]`), document.querySelector(`[data-bw-around="${of}"]`)].map((e) => wind(e, [{ opacity: 0 }, { opacity: 1 }]));
    const midday = light("midday"), golden = light("golden"), show = (lights: typeof midday, at: number) => { for (const l of lights) l.to(ease(0, 1, at)); };
    const noon = find(".bw-day") ?? find(".bw-times") ?? find(".bw-photos"), late = find(".bw-venue") ?? find(".bw-know");
    // Both are worked out from the place on the page, not from their sections coming by: a tab may jump over a section.
    let spans = [[2, 3], [2, 3]];
    const stop = going(page, { from: 0, to: 1 }, {
      lag: 120,
      measure: () => {
        const view = roomFor(page), all = Math.max(1, page.offsetHeight - view);
        spans = ([[noon, 0.9, 0.35], [late, 1, 0.55]] as const).map(([part, from, to]) => (part ? [(part.offsetTop - view * from) / all, (part.offsetTop + part.offsetHeight - view * to) / all] : [2, 3]));
      },
      draw: (at) => [midday, golden].forEach((lights, i) => show(lights, clamp((at - spans[i][0]) / (spans[i][1] - spans[i][0] || 1)))),
    });
    return () => { stop(); for (const l of [...midday, ...golden]) l.end(); };
  }, []);

  useEffect(() => {
    const el = box.current, page = el?.parentElement;
    if (!el || !page || reduced) return;
    const view = el.querySelector<HTMLElement>(".bw-sky-view")!, tall = view.offsetHeight / (view.offsetWidth || 1);
    const pair = [...el.querySelectorAll<HTMLElement>(".bw-guide")].map((g, i) => {
      const f = flight(i * BEHIND, tall);
      return { g, move: wind(g, f.move), turn: wind(g.querySelector(".bw-guide-turn"), f.turn) };
    });
    const hero = page.querySelector<HTMLElement>(".bw-hero"), end = page.querySelector<HTMLElement>(".bw-closing"), air = wind(el.querySelector(".bw-guides"), [{ opacity: 0 }, { opacity: 1 }]);
    const face = facing(pair.map((p) => p.g));
    let from = 0, to = 1;
    const stop = going(page, { from: 0, to: 1 }, {
      lag: 160,
      // The first and the last scene have butterflies of their own.
      measure: () => { const all = Math.max(1, page.offsetHeight - (hero ? hero.clientHeight / 1.4 : 0)); from = (hero?.offsetHeight ?? 0) * 0.72 / all; to = (end?.offsetTop ?? page.offsetHeight) / all - 0.05; },
      draw: (at) => {
        const t = clamp((at - from) / (to - from));
        air.to(Math.min(ease(0, 0.02, t), ease(1, 0.975, t)));
        face.look(at);
        for (const p of pair) { p.move.to(t); p.turn.to(t); }
      },
    });
    const live = whileSeen(el, (seen) => el.toggleAttribute("data-live", seen));
    return () => { stop(); live(); air.end(); for (const p of pair) { p.move.end(); p.turn.end(); } };
  }, [reduced]);

  return (
    <div ref={box} aria-hidden className="bw-sky">
      <div className="bw-sky-view">
        <Light of="morning" eager />
        <Light of="midday" />
        <Light of="golden" />
        {!reduced && (
          <div className="bw-guides">
            <span className="bw-guide" data-kind="b"><span className="bw-guide-turn"><span className="bw-guide-back"><Butterfly kind="b" mood="fly" /></span></span></span>
            <span className="bw-guide" data-kind="a"><span className="bw-guide-turn"><span className="bw-guide-back"><Butterfly kind="a" mood="fly" /></span></span></span>
          </div>
        )}
      </div>
    </div>
  );
}

