import { frame, cancelFrame, type FrameData } from "motion/react";

/**
 * The one wind. It comes from the left and blows over the whole page: its strength rises and
 * falls slowly and unevenly, and everything that moves by itself (kites, tails, ribbons, the
 * grass) reads it from here, so that a gust reaches all of them. The scroll says where things
 * are; the wind only moves them a little around that place.
 *
 * One callback in motion's frame loop, and only while something windy is on the screen, the tab
 * is in front and no sheet or photo is open over the page. Its clock stops with it, so
 * everything goes on from where it was. Never started for a guest who asked for less motion.
 */
export type Wind = { /** Seconds of wind so far. */ t: number; /** Its strength now, 0.35 to 1. */ force: number };

export const forceAt = (t: number) => 0.62 + 0.2 * Math.sin(t * 0.43) + 0.12 * Math.sin(t * 0.91 + 1.3) + 0.06 * Math.sin(t * 1.77 + 0.4);

type Windy = { draw: (w: Wind) => void; on: boolean };
const windy = new Set<Windy>();
let clock = 0, running = false;

/** The wind as it stands, for a picture that is drawn between two of its steps. */
export const windNow = (): Wind => ({ t: clock, force: forceAt(clock) });

const calm = () => document.hidden || !!document.querySelector("dialog[open]");

function step({ delta }: FrameData) {
  const here = [...windy].filter((w) => w.on);
  if (here.length === 0 || document.hidden) { cancelFrame(step); running = false; return; }
  if (calm()) return;
  clock += Math.min(delta, 60) / 1000;
  const now = windNow();
  frame.render(() => { for (const w of here) if (windy.has(w)) w.draw(now); });
}
function play() {
  if (running || document.hidden || ![...windy].some((w) => w.on)) return;
  running = true;
  frame.read(step, true);
}

/** Lets the wind reach `el` while it is on the screen. Returns how to stop it. */
export function blow(el: Element, draw: (w: Wind) => void) {
  const me: Windy = { draw, on: false }, over = new AbortController();
  windy.add(me);
  const seen = new IntersectionObserver(([e]) => { me.on = e.isIntersecting; play(); });
  seen.observe(el);
  document.addEventListener("visibilitychange", play, { signal: over.signal });
  return () => { windy.delete(me); seen.disconnect(); over.abort(); };
}
