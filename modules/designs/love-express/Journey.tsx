"use client";
/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */

import { useContext, useEffect, useRef } from "react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { DoorsOpenContext } from "@/modules/guest/components/reveal";
import { drawn, ease, part, riding, roomFor, wind } from "./film";
import { ART } from "./palette";
import { spare } from "./quality";
import { whileSeen } from "./quiet";

/** How much of the first view has gone by on its own once the doors have opened (the train sets off), when that starts and how long it takes (ms). */
const SETS_OFF = 0.24, STARTS = 1800, DEPARTS = 1450;

const SCENES = ["morning", "fields", "bridge", "evening"] as const;
type Scene = (typeof SCENES)[number];
type Stretch = "morning" | "fields" | "bridge" | "dusk" | "night";
/** A stretch of the page (`data-ride`), in screens from the page's top. */
type Ride = { on: Stretch; top: number; long: number; early: boolean };
const sceneOf = (on: Stretch): Scene => (on === "dusk" || on === "night" ? "evening" : on);

const slide = (from: number, to: number): Keyframe[] => [{ transform: `translate3d(${from}%, 0, 0)` }, { transform: `translate3d(${to}%, 0, 0)` }];
/** Along the deck, which falls 2.59% of the picture's height for each of its widths: quick at both ends, slower while the whole train is over the valley. */
const cross = drawn((t) => { const u = 2 * t - 1, x = 112 * (0.34 * u + 0.66 * u ** 3); return { transform: `translate3d(${x.toFixed(3)}%, ${(x * 0.0259).toFixed(3)}%, 0)` }; }, 40);
/** Behind the pavilion, along the foot of the mountains and in among the trees, smaller as it goes. */
const leave = drawn((t) => ({ transform: `translate3d(${(108 - 196 * t).toFixed(2)}%, 0, 0) scale(${(1 - 0.34 * t).toFixed(3)})`, opacity: 1 - ease(0.88, 1, t) }), 30);

/** What moves in each scene: the nearer a layer, the further it goes. */
const LAYERS: [string, Keyframe[]][] = [
  ["morning", slide(0, -30)], ["field", slide(0, -57)],
  ["fields", slide(0, -53)],
  ["valley", slide(2.5, -2.5)], ["span", slide(6, -6)], ["line", cross], ["steam", [{ transform: "scale(0.72, 0.85)" }, { transform: "scale(1.12, 1.1)" }]], ["trees", slide(8, -8)],
];

/**
 * What goes by outside. One sticky view lies behind the whole page, and the guest's own scrolling moves four real
 * landscapes in it, each cut into layers that go by at their own speed: misty fields in the morning, rice fields
 * in the rain until the sun breaks through, the train on its bridge above the valley, and the wedding's pavilion at
 * sunset, where night falls and the train leaves. Every stretch of the page with `data-ride` has its scene, and the
 * scroll position alone says where everything stands, so all of it runs backwards on the way up. The mahogany window
 * stays round the view, except where the guest goes out through it: over the bridge and at the end.
 *
 * With less motion each scene is one settled picture. A scene's photographs are fetched when its turn is near, or
 * when the ones before it are complete.
 */
export function Journey() {
  const box = useRef<HTMLDivElement>(null), reduced = useReducedMotion(), opened = useContext(DoorsOpenContext);
  const isOpen = useRef(opened), nudge = useRef<() => void>(undefined);
  useEffect(() => { isOpen.current = opened; nudge.current?.(); }, [opened]);

  useEffect(() => {
    const el = box.current, page = el?.parentElement;
    if (!el || !page) return;
    const weak = spare(), one = (layer: string) => el.querySelector(`[data-layer="${layer}"]`);
    const sets = SCENES.map((scene) => { const set = el.querySelector<HTMLElement>(`[data-scene="${scene}"]`)!; return { scene, set, fade: wind(set, [{ opacity: 0, visibility: "visible" }, { opacity: 1, visibility: "visible" }]), on: false }; });
    const layers = new Map(LAYERS.map(([name, frames]) => [name, wind(one(name), frames)]));
    const walk = wind(one("walk"), slide(0, -48)), back = wind(one("back"), slide(0, 15)), dark = wind(one("night"), [{ opacity: 0, visibility: "hidden" }, { opacity: 0.02, visibility: "visible", offset: 0.02 }, { opacity: 1, visibility: "visible" }]), away = wind(one("away"), leave);
    const frame = wind(el.querySelector(".lx-window"), [{ transform: "none", opacity: 1, visibility: "visible" }, { transform: "scale(1.75)", opacity: 1, visibility: "visible", offset: 0.82 }, { transform: "scale(2.2)", opacity: 0, visibility: "hidden" }]);
    const rain = wind(el.querySelector(".lx-rain"), [{ opacity: 0, visibility: "hidden" }, { opacity: 0.02, visibility: "visible", offset: 0.02 }, { opacity: 1, visibility: "visible" }]);
    const sun = wind(el.querySelector(".lx-sun"), [{ opacity: 0 }, { opacity: 1 }]);
    const move = (at: number, ...names: string[]) => { for (const n of names) layers.get(n)!.to(at); };
    let rides: Ride[] = [], lead = isOpen.current ? SETS_OFF : 0, now = 0, timer = 0, pace = 0, all = false, gone = false;

    /** Fetches a scene's photographs, once; each shows itself when it is ready. */
    const load = (scene: Scene) => {
      const set = el.querySelector<HTMLElement>(`[data-scene="${scene}"]`)!;
      return Promise.allSettled([...set.querySelectorAll<HTMLImageElement>("img")].map((img) => { if (!img.getAttribute("src")) img.src = img.dataset.src!; return img.decode().then(() => { if (!gone) img.toggleAttribute("data-on", true); }); }));
    };
    const look = (at: number) => {
      now = at;
      const seen: Record<Scene, number> = { morning: 1, fields: 0, bridge: 0, evening: 0 };
      for (const { on, top, early } of rides) {
        if (on === "morning") continue;
        const from = early ? -1.9 : on === "bridge" ? -0.62 : -0.72, scene = sceneOf(on);
        seen[scene] = Math.max(seen[scene], ease(from, from + 0.5, at - top));
      }
      const covers = SCENES.findLastIndex((s) => seen[s] >= 1);
      sets.forEach((s, i) => {
        // Also for the scenes that are not seen: after a jump upwards a later one would otherwise stay over this one.
        s.fade.to(i >= covers ? seen[s.scene] : 0);
        const on = seen[s.scene] > 0 && i >= covers;
        if (on !== s.on) { s.on = on; s.set.toggleAttribute("data-live", on); }
      });
      const ride = (on: Stretch) => rides.find((r) => r.on === on), since = (r?: Ride) => (r ? at - r.top : -9);
      const morning = ride("morning"), fields = ride("fields"), bridge = ride("bridge"), dusk = ride("dusk"), night = ride("night");
      if (morning) move(reduced ? 0 : lead + (1 - lead) * part(0, morning.long, since(morning)), "morning", "field");
      let out = 0;
      if (fields) {
        const wet = part(-0.7, fields.long - 0.45, since(fields)), near = seen.fields;
        move(reduced ? 0.5 : wet, "fields");
        rain.to(near * (1 - ease(0.42, 0.74, wet)));
        sun.to(near * ease(0.5, 0.72, wet) * (1 - ease(0.8, 1, wet)));
      }
      if (bridge) {
        const b = since(bridge) / Math.max(0.01, bridge.long - 1), t = part(-0.16, 1.14, b);
        move(reduced ? 0.5 : t, "valley", "span", "line", "steam", "trees");
        // Out through the glass, and in again at another window.
        out = ease(0, 0.2, b) * (1 - ease(0.82, 1, b));
      }
      if (dusk) walk.to(reduced ? 1 : part(-1.4, Math.max(0.4, dusk.long - 1.1), since(dusk)));
      if (night) {
        const n = since(night), long = Math.max(0.5, night.long - 1);
        dark.to(ease(-0.72, 0.12, n));
        back.to(reduced ? 0 : part(-0.2, long, n));
        away.to(reduced ? 0.42 : part(-0.55, long * 0.96, n));
        if (n > -0.5) out = ease(-0.1, 0.32, n);
      }
      frame.to(reduced ? 0 : out);
      for (const { on, top, long } of rides) if (at > top - 1.9 && at < top + long + 1) void load(sceneOf(on));
    };
    /** One scene after the other, once the doors are open: a guest who reads slowly finds all of them ready. */
    const onwards = async () => {
      if (all || weak || !isOpen.current) return;
      all = true;
      for (const scene of SCENES) { if (gone) return; await load(scene); }
    };
    const stop = riding(page, {
      lag: 60,
      measure: () => {
        const view = roomFor(page) || 1;
        rides = [...page.querySelectorAll<HTMLElement>("[data-ride]")].map((stretch) => {
          let top = 0;
          for (let e: HTMLElement | null = stretch; e && e !== page; e = e.offsetParent as HTMLElement | null) top += e.offsetTop;
          return { on: stretch.dataset.ride as Stretch, top: top / view, long: stretch.offsetHeight / view, early: stretch.hasAttribute("data-early") };
        });
      },
      draw: look,
    });
    nudge.current = () => {
      if (!isOpen.current) return;
      timer ||= window.setTimeout(onwards, document.querySelector(".lx-gate") ? 3900 : 600);
      if (reduced || lead >= SETS_OFF) return;
      // The land starts to go by as the doors part.
      const from = performance.now() + (document.querySelector(".lx-gate") ? STARTS : 0);
      const roll = (time: number) => { lead = SETS_OFF * ease(from, from + DEPARTS, time); look(now); if (lead < SETS_OFF) pace = requestAnimationFrame(roll); };
      pace = requestAnimationFrame(roll);
    };
    nudge.current();
    const seen = whileSeen(el, (is) => el.toggleAttribute("data-live", is));
    return () => { gone = true; stop(); seen(); window.clearTimeout(timer); cancelAnimationFrame(pace); nudge.current = undefined; for (const w of [...sets.map((s) => s.fade), ...layers.values(), walk, back, dark, away, frame, rain, sun]) w.end(); };
  }, [reduced]);

  return (
    <div ref={box} aria-hidden className="lx-journey">
      <div className="lx-view">
        <div data-scene="morning" className="lx-set">
          <img data-layer="morning" src={ART.morning} alt="" />
          <img data-layer="field" src={ART.field} alt="" />
        </div>
        <div data-scene="fields" className="lx-set"><img data-layer="fields" data-src={ART.fields} alt="" /></div>
        <div data-scene="bridge" className="lx-set">
          <img data-layer="valley" data-src={ART.valley} alt="" />
          <div data-layer="span">
            <img data-src={ART.bridge} alt="" className="lx-steel" />
            <div data-layer="line"><img data-layer="steam" data-src={ART.steam} alt="" /><img data-src={ART.train} alt="" className="lx-train" /></div>
          </div>
          <img data-layer="trees" data-src={ART.trees} alt="" />
        </div>
        <div data-scene="evening" className="lx-set">
          <div data-layer="back">
            <div data-layer="walk">
              <img data-src={ART.dusk} alt="" />
              <div data-layer="night"><img data-src={ART.night} alt="" /><span className="lx-gone"><span data-layer="away"><img data-src={ART.steam} alt="" /><img data-src={ART.trainNight} alt="" /></span></span></div>
            </div>
          </div>
        </div>
        <span className="lx-sun" />
        <span className="lx-rain"><i /><i /><i /><i /><i /><i /><i /></span>
        <span className="lx-window" />
      </div>
    </div>
  );
}
