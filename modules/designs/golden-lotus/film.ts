import { cancelFrame, frame, type FrameData } from "motion/react";
import { scroller } from "./watch";

/**
 * The invitation as a film the guest plays with their finger. A scene belongs to a stretch of
 * the page; how far that stretch has gone by is the moment shown, so stopping leaves a still
 * and scrolling up runs it backwards from there. The picture follows the scroll a breath
 * behind it, which turns the steps of a wheel or a thumb into one movement. (The app's own
 * Lenis smooths the wheel; this only listens to where the page is.)
 *
 * All scenes share one callback in motion's frame loop. It runs only while a scene near the
 * screen is still catching up; it reads every place first and draws afterwards, and never
 * renders React. Callers don't start scenes for a guest who asked for less motion.
 */

export const clamp = (v: number, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, v));
export const mix = (a: number, b: number, t: number) => a + (b - a) * t;
/** How far `v` has gone from `a` to `b`, setting off and arriving gently. */
export const ease = (a: number, b: number, v: number) => {
  const t = clamp((v - a) / (b - a));
  return t * t * t * (t * (t * 6 - 15) + 10);
};

export type SceneOptions = {
  /** Called before the next draw whenever a size may have changed. */
  measure?: () => void;
  /** `at` is the picture's own moment, a little behind the scroll; `goal` is where the scroll itself is. Nothing is measured in here: that would make the browser work out the page twice in one frame. */
  draw: (at: number, goal: number) => void;
  /** Out of reach of the screen. */
  leave?: () => void;
  /** How far behind the scroll the picture runs (ms). */
  lag?: number;
};
type Scene = Required<Pick<SceneOptions, "draw" | "lag">> & { size?: () => void; where: () => number; on: boolean; resized: boolean; entering: boolean; at: number; goal: number };

const scenes = new Set<Scene>();
let running = false;

function step({ delta }: FrameData) {
  const changed: Scene[] = [];
  let moving = false;
  for (const s of scenes) {
    if (!s.on) continue;
    const must = s.resized || s.entering;
    if (s.resized) s.size?.();
    const goal = (s.goal = s.where());
    // A scene that has just come within reach starts where the page is; it doesn't race to get there.
    // After a jump (End, a link) it runs in from one screen away at most, also on a phone that draws few frames.
    let next = s.entering ? goal : goal + clamp(s.at - goal, -1, 1) * Math.exp(-Math.min(delta, 100) / s.lag);
    if (Math.abs(goal - next) < 0.0004) next = goal;
    else moving = true;
    if (must || next !== s.at) changed.push(s);
    s.at = next;
    s.resized = s.entering = false;
  }
  if (changed.length) frame.render(() => { for (const s of changed) if (scenes.has(s)) s.draw(s.at, s.goal); });
  if (moving) return;
  cancelFrame(step);
  running = false;
}

function play() {
  if (running) return;
  running = true;
  frame.read(step, true);
}

function scene(el: Element, sized: Element[], where: (root: Element | null) => number, { measure, draw, leave, lag = 120 }: SceneOptions) {
  const root = scroller(el), over = new AbortController();
  const s: Scene = { draw, lag, size: measure, where: () => where(root), on: false, resized: true, entering: true, at: 0, goal: 0 };
  scenes.add(s);
  const near = new IntersectionObserver(([e]) => {
    if (e.isIntersecting === s.on) return;
    s.on = e.isIntersecting;
    if (!s.on) return leave?.();
    s.entering = true;
    play();
  }, { root, rootMargin: "25% 0px" });
  near.observe(el);
  const sizes = new ResizeObserver(() => { s.resized = true; play(); });
  for (const part of sized) sizes.observe(part);
  (root ?? window).addEventListener("scroll", play, { passive: true, signal: over.signal });
  window.addEventListener("resize", play, { signal: over.signal });
  return () => { scenes.delete(s); near.disconnect(); sizes.disconnect(); over.abort(); };
}

const topOf = (root: Element | null) => (root ? root.getBoundingClientRect().top + root.clientTop : 0);
/** As tall as it is drawn, like every place measured here: the template picker shrinks its whole phone. */
const heightOf = (root: Element | null) => (root ? root.getBoundingClientRect().height : window.innerHeight);
/** The height of what `el` is seen in: the window, or a preview's box. */
export const viewOf = (el: Element) => heightOf(scroller(el));

/**
 * A scene that holds still while it plays: `stage` is `position: sticky` inside `reel`, and
 * `at` counts how far the reel has run since the stage stopped, in stage heights. A stage
 * taller than the screen (a phone on its side) is scrolled to its own end first.
 */
export function held(reel: HTMLElement, stage: HTMLElement, options: SceneOptions) {
  let height = 1, first = 0;
  const measure = () => {
    const root = scroller(reel), box = stage.getBoundingClientRect(), zoom = box.height / (stage.offsetHeight || 1);
    const spare = Math.max(0, stage.offsetHeight - heightOf(root) / (root ? zoom : 1) - 1);
    stage.style.top = spare ? `${-spare}px` : "";
    first = spare * zoom;
    height = box.height || 1;
    options.measure?.();
  };
  return scene(reel, [reel, stage], (root) => (topOf(root) - reel.getBoundingClientRect().top - first) / height, { ...options, measure });
}

/** Puts the page at a moment of a held scene, at once; the picture then runs there by itself. */
export function cue(reel: HTMLElement, stage: HTMLElement, at: number) {
  const root = scroller(reel), box = stage.getBoundingClientRect(), zoom = box.height / (stage.offsetHeight || 1);
  const first = -parseFloat(stage.style.top || "0") * zoom, now = root ? root.scrollTop : window.scrollY;
  (root ?? window).scrollTo({ top: now + reel.getBoundingClientRect().top - topOf(root) + first + at * box.height, behavior: "instant" });
}

/** Something that goes by: 0 when its top reaches `from` (a share of the screen's height, from the top), 1 when its `edge` reaches `to`. */
export function going(el: HTMLElement, { from, to = from, edge = "bottom" }: { from: number; to?: number; edge?: "top" | "bottom" }, options: SceneOptions) {
  return scene(el, [el], (root) => {
    const box = el.getBoundingClientRect(), view = heightOf(root), top = box.top - topOf(root);
    const start = view * from, end = view * to - (edge === "bottom" ? box.height : 0);
    return clamp((start - top) / (start - end || 1));
  }, options);
}
