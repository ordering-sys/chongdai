"use client";
/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */

import { useEffect, useRef, type ReactNode } from "react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { ease, going, wind } from "./film";
import { Lantern } from "./Flame";
import { ART } from "./palette";
import { whileSeen } from "./quiet";
import { River } from "./River";
import { arm } from "./trip";

/**
 * The egret's frame sheet (across and down) and its three parts: it stands and looks round, pushes off, and
 * then repeats one whole wingbeat cycle for as long as it crosses the sky. `ms` is the film's own frame time.
 */
const EGRET = { across: 6, down: 5, ms: 1000 / 14, stand: 14, lift: 24, beat: 6, turns: 9 };
const cell = (i: number) => `${((i % EGRET.across) / (EGRET.across - 1)) * 100}% ${(Math.floor(i / EGRET.across) / (EGRET.down - 1)) * 100}%`;
const TOTAL = EGRET.lift + EGRET.beat * EGRET.turns;

/**
 * "Two Lights Downriver": the same river from higher up. As the guest scrolls, two lanterns come together
 * in one current and go downstream side by side until they are two small lights among the others; scrolling
 * back brings them near again. A real egret on the far bank looks round, pushes off and crosses the clear
 * strip under the moon: once for each visit, and always forwards. Arriving also arms the ripple at the top.
 */
export function Closing({ children }: { children: ReactNode }) {
  const box = useRef<HTMLElement>(null), reduced = useReducedMotion();
  useEffect(() => {
    const el = box.current;
    if (!el || reduced) return;
    const find = (name: string) => el.querySelector(name);
    const scene = wind(find(".wm-cam"), [{ transform: "translateY(6%) scale(1.3)" }, { transform: "none" }]);
    const veil = wind(find(".wm-closing-veil"), [{ opacity: 1 }, { opacity: 0 }]);
    // Each scales about its point on the horizon, as something does that floats away over level water.
    const pair = [wind(find('.wm-twin[data-at="a"]'), [{ transform: "translateX(-34%) scale(1.45)" }, { transform: "translateX(-9%) scale(0.52)", offset: 0.55 }, { transform: "translateX(-3.2%) scale(0.2)" }]), wind(find('.wm-twin[data-at="b"]'), [{ transform: "translateX(38%) scale(1.2)" }, { transform: "translateX(10%) scale(0.47)", offset: 0.55 }, { transform: "translateX(3.2%) scale(0.19)" }])];
    const bird = find(".wm-egret"), frames = find(".wm-egret > i");
    // Its pictures come when the closing is two screens away.
    const fetch = new IntersectionObserver(([e]) => { if (e.isIntersecting) { fetch.disconnect(); el.dataset.bird = ""; } }, { rootMargin: "200% 0px" });
    fetch.observe(el);
    let acts: Animation[] = [], gone = false, seen = false;
    const fly = () => {
      if (gone || !bird || !frames) return;
      gone = true;
      const time = { duration: TOTAL * EGRET.ms, fill: "both" as const }, at = (i: number) => i / TOTAL;
      acts = [
        frames.animate([...Array.from({ length: TOTAL }, (_, i) => ({ backgroundPosition: cell(i < EGRET.lift ? i : EGRET.lift + ((i - EGRET.lift) % EGRET.beat)), offset: at(i), easing: "steps(1, end)" })), { backgroundPosition: cell(EGRET.lift), offset: 1 }], time),
        // Up from the push of its legs, then level, and out over the far side.
        bird.animate([
          { transform: "none", offset: 0 }, { transform: "none", offset: at(EGRET.stand), easing: "cubic-bezier(0.5, 0, 0.8, 0.6)" },
          { transform: "translate(3cqw, calc(var(--ph) * -0.022))", offset: at(EGRET.stand + 6), easing: "cubic-bezier(0.3, 0.3, 0.7, 0.8)" },
          { transform: "translate(17cqw, calc(var(--ph) * -0.052))", offset: at(EGRET.lift + 8), easing: "cubic-bezier(0.2, 0.3, 0.6, 1)" },
          { transform: "translate(112cqw, calc(var(--ph) * -0.088)) scale(0.8)", offset: 1 },
        ], time),
      ];
      if (!seen) acts.forEach((a) => a.pause());
    };
    const stop = going(el, { from: 1, to: 1 }, {
      lag: 90,
      draw: (at) => {
        const q = ease(0.05, 0.95, at);
        scene.to(q); veil.to(ease(0.08, 0.4, at)); pair.forEach((p) => p.to(ease(0.16, 1, at)));
        if (at > 0.7) fly();
        if (at > 0.95) arm(el);
      },
      // Out of reach it stands on its bank again, for the next visit.
      leave: () => { acts.forEach((a) => a.cancel()); acts = []; gone = false; },
    });
    const calm = whileSeen(el, (s) => { seen = s; el.toggleAttribute("data-live", s); for (const a of acts) { if (s && a.playState === "paused") a.play(); else if (!s && a.playState === "running") a.pause(); } });
    return () => { fetch.disconnect(); stop(); calm(); for (const w of [scene, veil, ...pair]) w.end(); acts.forEach((a) => a.cancel()); };
  }, [reduced]);
  return (
    <section ref={box} aria-labelledby="wm-closing" className="wm-closing" data-film={reduced ? undefined : ""} data-bird={reduced ? "" : undefined}>
      <div className="wm-closing-stage">
        <div aria-hidden className="wm-closing-scene">
          <div className="wm-cam"><River scene="rise" /><span className="wm-egret"><i /></span></div>
          <span className="wm-twin" data-at="b"><Lantern lazy beat={1.3} /></span>
          <span className="wm-twin" data-at="a"><Lantern lazy beat={0.2} /></span>
          <img src={ART.bloom} width={260} height={309} alt="" loading="lazy" className="wm-closing-bloom" />
          <span className="wm-closing-veil" />
        </div>
        <div className="wm-closing-words">{children}</div>
      </div>
    </section>
  );
}
