import { cancelFrame, frame, type FrameData } from "motion/react";
import { scroller } from "./watch";

/**
 * A design's scenes, moved by the guest's own scrolling. A scene belongs to a stretch of the
 * page; how far that stretch has gone by is the moment shown, so stopping leaves a still and
 * scrolling up runs it backwards from there. It follows the scroll a few hundredths of a second
 * behind, only enough to join the steps of a thumb. (The app's own Lenis smooths the wheel; this
 * only listens to where the page is, and nothing here ever holds the page.)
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
  /** Listens from anywhere on the page: for what must be right even after a jump right over its stretch. */
  always?: boolean;
  /** How far behind the scroll the picture runs (ms). */
  lag?: number;
};
type Scene = Required<Pick<SceneOptions, "draw" | "lag">> & {
  size?: () => void;
  where: () => number;
  on: boolean;
  resized: boolean;
  entering: boolean;
  at: number;
  goal: number;
};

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
  if (changed.length)
    frame.render(() => {
      for (const s of changed) if (scenes.has(s)) s.draw(s.at, s.goal);
    });
  if (moving) return;
  cancelFrame(step);
  running = false;
}

function play() {
  if (running) return;
  running = true;
  frame.read(step, true);
}

function scene(
  el: Element,
  sized: Element[],
  where: (root: Element | null) => number,
  { measure, draw, leave, always, lag = 45 }: SceneOptions,
) {
  const root = scroller(el),
    over = new AbortController();
  const s: Scene = {
    draw,
    lag,
    size: measure,
    where: () => where(root),
    on: false,
    resized: true,
    entering: true,
    at: 0,
    goal: 0,
  };
  scenes.add(s);
  const near = new IntersectionObserver(
    ([e]) => {
      if (e.isIntersecting === s.on) return;
      s.on = e.isIntersecting;
      if (!s.on) {
        // Passed by a jump (a tab, Back to top): it settles where the page is, or it would stay half way behind the next scene.
        s.at = s.goal = s.where();
        s.draw(s.at, s.goal);
        return leave?.();
      }
      s.entering = true;
      play();
    },
    { root, rootMargin: always ? "99999px 0px" : "25% 0px" },
  );
  near.observe(el);
  const sizes = new ResizeObserver(() => {
    s.resized = true;
    play();
  });
  for (const part of sized) sizes.observe(part);
  (root ?? window).addEventListener("scroll", play, { passive: true, signal: over.signal });
  window.addEventListener("resize", play, { signal: over.signal });
  return () => {
    scenes.delete(s);
    near.disconnect();
    sizes.disconnect();
    over.abort();
  };
}

const topOf = (root: Element | null) => (root ? root.getBoundingClientRect().top + root.clientTop : 0);
/** As tall as it is drawn, like every place measured here: the template picker shrinks its whole phone. */
const heightOf = (root: Element | null) => (root ? root.getBoundingClientRect().height : window.innerHeight);
/** The height of what `el` is seen in: the window, or a preview's box. */
export const viewOf = (el: Element) => heightOf(scroller(el));
/** The same in `el`'s own pixels: a preview may draw it smaller. */
export const roomFor = (el: HTMLElement) =>
  viewOf(el) / (el.getBoundingClientRect().height / (el.offsetHeight || 1) || 1);

/** Something that goes by: 0 when its top reaches `from` (a share of the screen's height, from the top), 1 when its `edge` reaches `to`. */
export function going(
  el: HTMLElement,
  { from, to = from, edge = "bottom" }: { from: number; to?: number; edge?: "top" | "bottom" },
  options: SceneOptions,
) {
  return scene(
    el,
    [el],
    (root) => {
      const box = el.getBoundingClientRect(),
        view = heightOf(root),
        top = box.top - topOf(root);
      const start = view * from,
        end = view * to - (edge === "bottom" ? box.height : 0);
      return clamp((start - top) / (start - end || 1));
    },
    options,
  );
}

/** The whole page as one journey: how many screens of it have gone by above the screen's top (the numbers run on over every section). */
export const riding = (el: HTMLElement, options: SceneOptions) =>
  scene(el, [el], (root) => (topOf(root) - el.getBoundingClientRect().top) / heightOf(root), options);

/** How far `v` has gone from `a` to `b`, at one even pace. */
export const part = (a: number, b: number, v: number) => clamp((v - a) / (b - a || 1));

/**
 * A still that can be wound to any moment: the keyframes held by a paused animation, shown at
 * `at` (0–1). Nothing is written to the element's `style`, because the app has page-wide rules
 * that look for style attributes, and each change would make the browser restyle the whole page.
 */
export function wind(el: Element | null | undefined, frames: Keyframe[]) {
  const film = el?.animate(frames, { duration: 1000, fill: "both" });
  film?.pause();
  return {
    to: (at: number) => {
      if (film) film.currentTime = clamp(at) * 1000;
    },
    end: () => film?.cancel(),
  };
}

/** The keyframes of a movement worked out from its moment. */
export const drawn = (look: (at: number) => Keyframe, steps = 50) =>
  Array.from({ length: steps + 1 }, (_, i) => look(i / steps));

/** Runs `measure` now and whenever one of `parts` changes size (fonts, photographs, the language, a turned phone). */
export function sized(parts: Element[], measure: () => void) {
  const watch = new ResizeObserver(measure);
  for (const p of parts) watch.observe(p);
  window.addEventListener("resize", measure);
  return () => {
    watch.disconnect();
    window.removeEventListener("resize", measure);
  };
}
