import { cancelFrame, frame, type FrameData } from "motion/react";

/**
 * The film from first light to sunset, moved by the guest's own scrolling. A scene belongs to a
 * stretch of the page; how far that stretch has gone by is the moment shown, so stopping leaves a still and
 * scrolling up runs it backwards from there. It follows the scroll a few hundredths of a second
 * behind, only enough to join the steps of a thumb. (The app's own Lenis smooths the wheel; this
 * only listens to where the page is, and nothing here ever holds the page.)
 *
 * All scenes share one callback in motion's frame loop. It runs only while a scene near the
 * screen is still catching up; it reads every place first and draws afterwards, and never
 * renders React. Callers don't start scenes for a guest who asked for less motion.
 */

/** What an element scrolls in: an invitation preview's own box, or null for the page itself. */
export function scroller(el: Element): HTMLElement | null {
  let box = el.parentElement;
  while (box && box !== document.body) {
    if (/auto|scroll/.test(getComputedStyle(box).overflowY)) return box;
    box = box.parentElement;
  }
  return null;
}

/**
 * How much smaller a preview's box is drawn as a whole (the template picker shrinks its phone to fit).
 * `getBoundingClientRect` includes this, but `scrollTop` and `clientHeight` do not: divide by it before mixing them.
 */
export const drawnScale = (root: HTMLElement | null) => (root && root.getBoundingClientRect().height / root.offsetHeight) || 1;
/** How far `el`'s top is below the top of what it scrolls in, and its height, both in that box's own pixels. */
export const placeIn = (root: HTMLElement | null, el: Element) => {
  const box = el.getBoundingClientRect(), scale = drawnScale(root);
  return { top: root ? (box.top - root.getBoundingClientRect().top) / scale - root.clientTop : box.top, height: box.height / scale };
};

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

function scene(el: Element, sized: Element[], where: (root: HTMLElement | null) => number, { measure, draw, leave, lag = 45 }: SceneOptions) {
  const root = scroller(el), over = new AbortController();
  const s: Scene = { draw, lag, size: measure, where: () => where(root), on: false, resized: true, entering: true, at: 0, goal: 0 };
  scenes.add(s);
  const near = new IntersectionObserver(([e]) => {
    if (e.isIntersecting === s.on) return;
    s.on = e.isIntersecting;
    if (!s.on) {
      // It may have been jumped past: leave it as it should stand from here.
      s.at = s.goal = s.where();
      frame.render(() => { if (scenes.has(s)) { s.draw(s.at, s.goal); leave?.(); } });
      return;
    }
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

const heightOf = (root: Element | null) => (root ? root.clientHeight : window.innerHeight);

/** Something that goes by: 0 when its top reaches `from` (a share of the screen's height, from the top), 1 when its `edge` reaches `to`. */
export function going(el: HTMLElement, { from, to = from, edge = "bottom" }: { from: number; to?: number; edge?: "top" | "bottom" }, options: SceneOptions) {
  return scene(el, [el], (root) => {
    const { top, height } = placeIn(root, el), view = heightOf(root);
    const start = view * from, end = view * to - (edge === "bottom" ? height : 0);
    return clamp((start - top) / (start - end || 1));
  }, options);
}

/** The whole page: 0 at its top, 1 at its end. `el` is what the scene draws. */
export function journey(el: HTMLElement, options: SceneOptions) {
  return scene(el, [document.body], (root) => {
    const page = root ?? document.documentElement;
    return clamp(page.scrollTop / Math.max(1, page.scrollHeight - page.clientHeight));
  }, options);
}

/**
 * A still that can be wound to any moment: the keyframes held by a paused animation, shown at
 * `at` (0–1). Nothing is written to the element's `style`, because the app has page-wide rules
 * that look for style attributes, and each change would make the browser restyle the whole page.
 */
export function wind(el: Element | null | undefined, frames: Keyframe[]) {
  const film = el?.animate(frames, { duration: 1000, fill: "both" });
  film?.pause();
  return { to: (at: number) => { if (film) film.currentTime = clamp(at) * 1000; }, end: () => film?.cancel() };
}

/** The keyframes of a movement worked out from its moment. */
export const drawn = (look: (at: number) => Keyframe, steps = 50) => Array.from({ length: steps + 1 }, (_, i) => look(i / steps));

/**
 * The light that crosses the pearl arch belongs to a whole journey: the closing arms it, and the hero
 * spends it when the guest is back at the top. Kept for each page by itself: an editor may show two.
 */
const armed = new WeakSet<Element>();
const pageOf = (el: Element) => el.closest(".ov-page") ?? el;
export const arm = (el: Element) => { armed.add(pageOf(el)); };
/** Whether the light was waiting. It is spent now. */
export const spend = (el: Element) => armed.delete(pageOf(el));
