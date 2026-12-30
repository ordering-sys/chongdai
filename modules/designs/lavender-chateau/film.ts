import { cancelFrame, frame, type FrameData } from "motion/react";
import { scrollRoot } from "./watch";

/**
 * The page as a film. A scene is a stretch of the page; where the guest has scrolled to in
 * it is the moment being shown, forwards and backwards. The moment follows the scroll a
 * little behind it, so a finger's or a wheel's steps become one smooth movement (the wheel
 * is already smoothed by the app's own Lenis, which this only listens to).
 *
 * One frame loop serves every scene. It runs only while a scene on or near the screen is
 * still catching up, reads all positions first and draws afterwards, and never touches
 * React. Nothing here starts for a guest who asked for less motion: callers check that.
 */

export const clamp = (v: number, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, v));
export const mix = (a: number, b: number, t: number) => a + (b - a) * t;
/** How far `v` is on its way from `a` to `b`, starting and ending gently. */
export const ease = (a: number, b: number, v: number) => {
  const t = clamp((v - a) / (b - a));
  return t * t * t * (t * (t * 6 - 15) + 10);
};

type Scene = {
  near: boolean;
  /** Sizes may have changed since they were last measured. */
  stale: boolean;
  /** Just come into range: take the scroll's own place at once instead of running to it. */
  fresh: boolean;
  at: number;
  lag: number;
  measure: () => void;
  read: () => number;
  draw: (at: number) => void;
};

const scenes = new Set<Scene>();
let awake = false;

function tick({ delta }: FrameData) {
  const due: Scene[] = [];
  let busy = false;
  for (const s of scenes) {
    if (!s.near) continue;
    const forced = s.stale || s.fresh;
    if (s.stale) s.measure();
    const goal = s.read(), before = s.at;
    s.at = s.fresh ? goal : goal + (before - goal) * Math.exp(-Math.min(delta, 50) / s.lag);
    if (Math.abs(goal - s.at) < 0.0004) s.at = goal;
    else busy = true;
    s.stale = s.fresh = false;
    if (forced || s.at !== before) due.push(s);
  }
  if (due.length) frame.render(() => { for (const s of due) if (scenes.has(s)) s.draw(s.at); });
  if (!busy) {
    cancelFrame(tick);
    awake = false;
  }
}

function wake() {
  if (awake) return;
  awake = true;
  frame.read(tick, true);
}

type Options = {
  /** Called again whenever sizes change, before the next draw. */
  measure?: () => void;
  draw: (at: number) => void;
  /** The scene has gone out of range. */
  leave?: () => void;
  /** How far behind the scroll it runs (ms). */
  lag?: number;
};

function follow(el: Element, sized: Element[], read: (root: Element | null) => number, { measure, draw, leave, lag = 130 }: Options) {
  const root = scrollRoot(el);
  const scene: Scene = { near: false, stale: true, fresh: true, at: 0, lag, measure: () => measure?.(), read: () => read(root), draw };
  scenes.add(scene);
  const around = new IntersectionObserver(([e]) => {
    if (scene.near === e.isIntersecting) return;
    scene.near = e.isIntersecting;
    if (scene.near) {
      scene.fresh = true;
      wake();
    } else leave?.();
  }, { root, rootMargin: "20% 0px" });
  around.observe(el);
  const resized = new ResizeObserver(() => { scene.stale = true; wake(); });
  for (const part of sized) resized.observe(part);
  const source: EventTarget = root ?? window;
  source.addEventListener("scroll", wake, { passive: true });
  window.addEventListener("resize", wake);
  return () => {
    scenes.delete(scene);
    around.disconnect();
    resized.disconnect();
    source.removeEventListener("scroll", wake);
    window.removeEventListener("resize", wake);
  };
}

/** As tall as it is drawn, like every place measured here: the template picker shrinks its whole phone. */
const heightOf = (root: Element | null) => (root ? root.getBoundingClientRect().height : window.innerHeight);
const topOf = (root: Element | null) => (root ? root.getBoundingClientRect().top + root.clientTop : 0);

/**
 * A pinned scene: `stage` stays on screen (position: sticky) while `track`, which holds it,
 * goes by. `at` is how far the track has gone since the stage was pinned, in stage heights.
 * A stage taller than the screen (a phone on its side) first scrolls to its own end.
 */
export function pinned(track: HTMLElement, stage: HTMLElement, options: Options & { content?: HTMLElement | null }) {
  let height = 1, over = 0;
  const measure = () => {
    const box = stage.getBoundingClientRect(), root = scrollRoot(track);
    const zoom = box.height / (stage.offsetHeight || 1);
    const seen = heightOf(root) / (root ? zoom : 1);
    const rest = options.content ? Math.max(0, options.content.offsetHeight - seen - 1) : 0;
    stage.style.top = rest ? `${-rest}px` : "";
    over = rest * zoom;
    height = box.height || 1;
    options.measure?.();
  };
  return follow(track, [track, stage], (root) => (topOf(root) - track.getBoundingClientRect().top - over) / height, { ...options, measure });
}

/** Something that goes by: `at` runs from 0, when its top passes `line` (a share of the screen's height, from the top), to 1, when its bottom does. */
export function passing(el: HTMLElement, line: number, options: Options) {
  return follow(el, [el], (root) => {
    const { top, height } = el.getBoundingClientRect();
    return clamp((topOf(root) + heightOf(root) * line - top) / (height || 1));
  }, options);
}

/** Puts the page at a moment of a pinned scene (in stage heights). The film then runs there by itself. */
export function seek(track: HTMLElement, stage: HTMLElement, at: number) {
  const root = scrollRoot(track);
  const from = root ? root.scrollTop : window.scrollY;
  const over = -parseFloat(stage.style.top || "0");
  const zoom = stage.getBoundingClientRect().height / (stage.offsetHeight || 1);
  const top = from + track.getBoundingClientRect().top - topOf(root) + over * zoom + at * stage.getBoundingClientRect().height;
  (root ?? window).scrollTo({ top, behavior: "instant" });
}
