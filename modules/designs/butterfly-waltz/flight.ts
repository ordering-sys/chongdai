import { clamp } from "./film";

/**
 * How the butterflies fly: always head first. A flight is a curve, and the way the head points is worked out from the
 * curve itself, never written by hand. Flying a scroll-wound path backwards would be tail first, so there the butterfly
 * turns round (`facing`, and the `[data-back]` rules in butterfly.css).
 */

export type Point = readonly number[];
/** Degrees clockwise from "up" of a movement on the screen. */
export const heading = (dx: number, dy: number) => (Math.atan2(dy, dx) * 180) / Math.PI + 90;
/** `a`, by whole turns, as near to `to` as it can be: nothing ever spins the long way round. */
const near = (a: number, to: number) => a + Math.round((to - a) / 360) * 360;

/** A smooth line through all the points (Catmull-Rom), at `t` from 0 to 1. */
export function along(points: readonly Point[], t: number): number[] {
  const last = points.length - 1, at = Math.min(clamp(t) * last, last - 1e-6), i = Math.floor(at), u = at - i;
  const [a, b, c, d] = [-1, 0, 1, 2].map((k) => points[Math.min(last, Math.max(0, i + k))]);
  return b.map((_, k) => 0.5 * (2 * b[k] + (c[k] - a[k]) * u + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * u * u + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * u * u * u));
}

/** The head's direction at each of `steps` + 1 moments of a path. `tall`: how many units of x one unit of y is worth on the screen. */
export function turns(path: (t: number) => Point, steps: number, tall = 1) {
  let was = 0;
  return Array.from({ length: steps + 1 }, (_, i) => {
    const t = i / steps, a = path(clamp(t - 0.004)), b = path(clamp(t + 0.004));
    return (was = near(heading(b[0] - a[0], (b[1] - a[1]) * tall), was));
  });
}

/**
 * A flight to or from a flower where the butterfly sits with its head at `head` degrees, as keyframes for an element
 * round it: a Bézier curve whose end at the flower runs along the body, so it comes to rest (or leaves) without a turn.
 * `points`: [x, y] in `unit`, the flower is [0, 0].
 */
export function perch(points: readonly [Point, Point, Point, Point], head: number, { unit, size, ease = (t) => t }: { unit: string; size: (t: number) => number; ease?: (t: number) => number }, steps = 28): Keyframe[] {
  const at = (t: number) => [0, 1].map((k) => (1 - t) ** 3 * points[0][k] + 3 * t * (1 - t) ** 2 * points[1][k] + 3 * t * t * (1 - t) * points[2][k] + t ** 3 * points[3][k]);
  const all = turns(at, 120), home = points[3][0] === 0 && points[3][1] === 0 ? 120 : 0, whole = near(all[home], head) - all[home];
  return Array.from({ length: steps + 1 }, (_, i) => {
    const t = clamp(ease(i / steps)), [x, y] = at(t), k = t * 120, j = Math.min(119, Math.floor(k)), a = all[j] + (all[j + 1] - all[j]) * (k - j);
    return { transform: `translate3d(calc(${unit} * ${x.toFixed(3)}), calc(${unit} * ${y.toFixed(3)}), 0) rotate(${(a + whole - head).toFixed(1)}deg) scale(${size(t).toFixed(3)})` };
  });
}

/** Turns these round while the scroll takes them back along their path. Called with every draw; writes only when it changes. */
export function facing(els: readonly Element[]) {
  // The farthest it has come this way: a little way back from there, also slowly, is a change of direction; a trembling finger isn't.
  let back = false, far = -1;
  return { look: (at: number, flying = true) => {
    if (far < 0) far = at;
    let now = back;
    if (back ? at - far > 0.0006 : far - at > 0.0006) { now = !back; far = at; } else far = back ? Math.min(far, at) : Math.max(far, at);
    if (!flying) now = false;
    if (now !== back) { back = now; for (const e of els) e.toggleAttribute("data-back", now); }
  } };
}
