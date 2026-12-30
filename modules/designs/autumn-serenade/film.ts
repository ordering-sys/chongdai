import { cancelFrame, frame, type FrameData } from "motion/react";
import { scrollRoot } from "./scroll-root";

/**
 * The invitation as one film, played by scrolling. Each scene owns a stretch of the page, and
 * how much of it has gone by is the moment on screen: down plays it, up plays it backwards.
 * The picture runs a breath behind the page, so the steps of a wheel or a thumb become one
 * movement. The app's own Lenis (index.ts) smooths the wheel; this only looks at where the
 * page is, and never holds or moves it.
 *
 * All scenes share one callback in motion's frame loop. It sleeps unless a scene near the
 * screen is still catching up, reads every position before anything is drawn, and never
 * renders React. A scene is only started for a guest who hasn't asked for less motion, so
 * every section must also be complete without one.
 */

export const clamp = (v: number, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, v));
export const mix = (a: number, b: number, t: number) => a + (b - a) * t;
/** How far `v` is from `a` to `b`, in a straight line. */
export const span = (a: number, b: number, v: number) => clamp((v - a) / (b - a));
/** The same, setting off and arriving gently. */
export const ease = (a: number, b: number, v: number) => {
  const t = span(a, b, v);
  return t * t * t * (t * (t * 6 - 15) + 10);
};

export type Shots = {
  /** Sizes may have changed: called before the next draw. */
  measure?: () => void;
  draw: (at: number) => void;
  /** The scene has gone out of reach of the screen. */
  leave?: () => void;
  /** How far behind the page the picture runs, in ms. */
  lag?: number;
};
type Scene = Shots & { read: () => number; near: boolean; stale: boolean; cut: boolean; at: number };

const scenes = new Set<Scene>();
let rolling = false;

function roll({ delta }: FrameData) {
  const due: Scene[] = [];
  let moving = false;
  for (const s of scenes) {
    if (!s.near) continue;
    const asked = s.stale || s.cut;
    if (s.stale) s.measure?.();
    const goal = s.read();
    // A scene that has just come near starts where the page is instead of racing there.
    let next = s.cut ? goal : goal + (s.at - goal) * Math.exp(-Math.min(delta, 50) / (s.lag ?? 110));
    if (Math.abs(goal - next) < 0.0005) next = goal;
    else moving = true;
    if (asked || next !== s.at) due.push(s);
    s.at = next;
    s.stale = s.cut = false;
  }
  if (due.length) frame.render(() => { for (const s of due) if (scenes.has(s)) s.draw(s.at); });
  if (moving) return;
  cancelFrame(roll);
  rolling = false;
}

function wake() {
  if (rolling) return;
  rolling = true;
  frame.read(roll, true);
}

/** What a scene is measured against: the preview's own box, or the window. */
const topOf = (root: Element | null) => (root ? root.getBoundingClientRect().top + root.clientTop : 0);
/** As tall as it is drawn, like every place measured here: the template picker shrinks its whole phone. */
export const heightOf = (root: Element | null) => (root ? root.getBoundingClientRect().height : window.innerHeight);

/** Starts a scene on `el`; `read` says which moment the page is at. Returns how to stop it. */
export function scene(el: Element, read: (root: Element | null) => number, shots: Shots, sized: Element[] = [el], reach = "25% 0px") {
  const root = scrollRoot(el), over = new AbortController();
  const s: Scene = { ...shots, read: () => read(root), near: false, stale: true, cut: true, at: 0 };
  scenes.add(s);
  const near = new IntersectionObserver(([e]) => {
    if (e.isIntersecting === s.near) return;
    s.near = e.isIntersecting;
    if (!s.near) return s.leave?.();
    s.cut = true;
    wake();
  }, { root, rootMargin: reach });
  near.observe(el);
  const sizes = new ResizeObserver(() => { s.stale = true; wake(); });
  for (const part of sized) sizes.observe(part);
  (root ?? window).addEventListener("scroll", wake, { passive: true, signal: over.signal });
  window.addEventListener("resize", () => { s.stale = true; wake(); }, { signal: over.signal });
  return () => { scenes.delete(s); near.disconnect(); sizes.disconnect(); over.abort(); };
}

/**
 * A scene that stays on screen while it plays. `stage` is `position: sticky` in `reel`, and
 * `at` is how far the reel has run since the stage stopped, in stage heights (below 0 while
 * it is still coming in). When `content` is taller than the screen (a phone on its side), the
 * stage is first scrolled to the end of it.
 */
export function held(reel: HTMLElement, stage: HTMLElement, { content, ...shots }: Shots & { content?: HTMLElement | null }) {
  let height = 1, first = 0;
  const measure = () => {
    const root = scrollRoot(reel), box = stage.getBoundingClientRect(), zoom = box.height / (stage.offsetHeight || 1);
    const spare = content ? Math.max(0, content.offsetTop + content.offsetHeight - heightOf(root) / (root ? zoom : 1)) : 0;
    stage.style.top = spare > 1 ? `${-spare}px` : "";
    first = spare > 1 ? spare * zoom : 0;
    height = box.height || 1;
    shots.measure?.();
  };
  return scene(reel, (root) => (topOf(root) - reel.getBoundingClientRect().top - first) / height, { ...shots, measure }, [reel, stage]);
}

/** Something that goes by: 0 when its top is at `from` (a share of the screen's height, from the top), 1 when its `edge` is at `to`. */
export function going(el: HTMLElement, from: number, to: number, shots: Shots, edge: "top" | "bottom" = "top") {
  return scene(el, (root) => {
    const box = el.getBoundingClientRect(), view = heightOf(root), start = view * from;
    return clamp((start - (box.top - topOf(root))) / (start - view * to + (edge === "bottom" ? box.height : 0) || 1));
  }, shots);
}

/** Takes the page to a moment of a held scene, and the picture runs there by itself. `cut`: go straight to it, without showing what lies between. */
export function cue(reel: HTMLElement, stage: HTMLElement, at: number, cut = false) {
  const root = scrollRoot(reel), box = stage.getBoundingClientRect(), zoom = box.height / (stage.offsetHeight || 1);
  const now = root ? root.scrollTop : window.scrollY, first = -parseFloat(stage.style.top || "0") * zoom;
  (root ?? window).scrollTo({ top: now + (reel.getBoundingClientRect().top - topOf(root) + first + at * box.height), behavior: "instant" });
  if (cut) for (const s of scenes) s.cut = true;
  wake();
}
