import { clamp, drawn, mix, wind } from "@/modules/designs/shared/film";

/**
 * The turning photo mobile. One angle drives the whole of it: the wooden arm, both threads of each clamp, the two
 * prints, their shadows and which one is in front. `u` is how far the half turn has gone by the clock (0–1, 900 ms);
 * `angle()` gives it its four beats, with a slow middle where the two prints hang side by side. Running `u`
 * backwards is the same turn undone, so it can be stopped, held or reversed anywhere.
 */
export const TURN_MS = 900;
/** The middle of the turn, where both prints can be compared. */
export const BESIDE = 0.5;

const BEATS = [
  [0, 0],
  [0.2, 0.15],
  [0.433, 0.43],
  [0.567, 0.57],
  [0.8, 0.85],
  [1, 1],
] as const;
/** The clock's moment → the arm's angle (0–π), smooth through the beats. */
export function angle(u: number) {
  const n = BEATS.length - 1;
  let i = 0;
  while (i < n - 1 && u > BEATS[i + 1][0]) i++;
  const [x0, y0] = BEATS[i],
    [x1, y1] = BEATS[i + 1],
    h = x1 - x0,
    t = clamp((u - x0) / h);
  // Cubic through the beats; still at both ends.
  const slope = (k: number) =>
    k === 0 || k === n ? 0 : (BEATS[k + 1][1] - BEATS[k - 1][1]) / (BEATS[k + 1][0] - BEATS[k - 1][0]);
  const t2 = t * t,
    t3 = t2 * t;
  return (
    Math.PI *
    ((2 * t3 - 3 * t2 + 1) * y0 +
      (t3 - 2 * t2 + t) * h * slope(i) +
      (-2 * t3 + 3 * t2) * y1 +
      (t3 - t2) * h * slope(i + 1))
  );
}

/** Widths as shares of the stage: a print in front, side by side, and behind. */
const NEAR = 0.8,
  EVEN = 0.43,
  FAR = 0.36;
/** The reach of the arm, and how far to the right the print behind shows its edge. */
const REACH = 0.24,
  EDGE = 0.262;
/** From the arm down to a clamp, in front (share of the stage's width). */
const THREAD = 0.085;
export const ARM_Y = 0.2;

type Place = { x: number; y: number; s: number; z: number };
/** Where a print hangs when its end of the arm is at angle `a` (0: in front). `way`: 1 when the one in front leaves to the left. */
export function place(a: number, way: 1 | -1): Place {
  const z = Math.cos(a),
    back = clamp(-z),
    w = z > 0 ? mix(EVEN, NEAR, z ** 1.25) : mix(EVEN, FAR, back),
    rest = clamp((back - 0.45) / 0.55);
  const s = w / NEAR,
    x = 0.5 - way * Math.sin(a) * REACH + rest * rest * (3 - 2 * rest) * EDGE;
  return { x, z, s, y: ARM_Y - z * 0.014 + THREAD * (0.35 + 0.65 * s) };
}

const STEPS = 48;
export type Card = "a" | "b";

/** Draws the mobile at any moment of a turn. `front` is the card in front at `u` = 0. */
export function rigging(stage: HTMLElement) {
  const one = (q: string) => stage.querySelector<HTMLElement>(q);
  const cards = { a: one('[data-card="a"]')!, b: one('[data-card="b"]')! },
    shades = { a: one('[data-shade="a"]'), b: one('[data-shade="b"]') };
  const lines = {
      a: [...stage.querySelectorAll('[data-threads="a"] line')],
      b: [...stage.querySelectorAll('[data-threads="b"] line')],
    },
    washer = one(".bs-washer");
  let films: ReturnType<typeof wind>[] = [],
    front: Card = "a",
    way: 1 | -1 = 1,
    shown = 0;
  const other = (c: Card): Card => (c === "a" ? "b" : "a");
  const spot = (c: Card, u: number) =>
    place(c === front ? angle(u) : Math.PI - angle(u), c === front ? way : (-way as 1 | -1));
  const draw = (u: number) => {
    shown = u;
    for (const f of films) f.to(u);
    for (const c of ["a", "b"] as const) {
      const p = spot(c, u),
        from = 0.5 + (p.x - 0.5) * 0.985,
        arm = ARM_Y - p.z * 0.014,
        half = 0.245 * p.s;
      lines[c].forEach((l, i) => {
        const side = i ? 1 : -1;
        l.setAttribute("x1", (from * 100 + side * 0.5).toFixed(2));
        l.setAttribute("y1", (arm * 100).toFixed(2));
        l.setAttribute("x2", ((p.x + side * half) * 100).toFixed(2));
        l.setAttribute("y2", (p.y * 100 + 0.4).toFixed(2));
      });
    }
    // The two change places in depth only where they hang clear of each other.
    stage.toggleAttribute("data-changed", u > BESIDE);
  };
  const build = () => {
    for (const f of films) f.end();
    const wide = stage.offsetWidth || 1,
      look =
        (c: Card) =>
        (u: number): Keyframe => {
          const p = spot(c, u),
            late = Math.sin(u * Math.PI * 2) * 1.5 * way * (c === front ? 1 : -1);
          return {
            transform: `translate3d(${((p.x - 0.5) * wide).toFixed(2)}px, ${(p.y * wide).toFixed(2)}px, 0) rotate(${late.toFixed(2)}deg) scale(${p.s.toFixed(4)})`,
          };
        };
    films = (["a", "b"] as const).flatMap((c) => [
      wind(cards[c], drawn(look(c), STEPS)),
      wind(
        shades[c],
        drawn((u) => {
          const p = spot(c, u);
          return {
            opacity: 0.16 + 0.2 * clamp(-p.z * 0.5 + 0.5),
            transform: `translate3d(${((p.x - 0.5) * wide + 10 + p.z * 12).toFixed(2)}px, ${(p.y * wide + 12 + p.z * 14).toFixed(2)}px, 0) scale(${p.s.toFixed(4)})`,
          };
        }, STEPS),
      ),
    ]);
    // The arm seen nearly from its end at rest: its drawn length is its true length turned away from us.
    films.push(
      wind(
        one(".bs-spar"),
        drawn((u) => {
          const a = angle(u);
          return {
            transform: `rotate(${(Math.cos(a) * -2).toFixed(2)}deg) scaleX(${Math.max(0.2, Math.abs(Math.sin(a))).toFixed(4)})`,
          };
        }, STEPS),
      ),
    );
    films.push(
      wind(
        washer,
        drawn((u) => ({ transform: `translate3d(${(Math.sin(angle(u)) * 5 * way).toFixed(2)}%, 0, 0)` }), STEPS),
      ),
    );
    draw(shown);
  };
  build();
  return {
    /** Says who is in front and which way the next turn goes, and shows the arm at rest. */
    rest: (card: Card, turn: 1 | -1 = way) => {
      front = card;
      way = turn;
      shown = 0;
      stage.toggleAttribute("data-b", card === "b");
      build();
    },
    draw,
    build,
    other,
    end: () => {
      for (const f of films) f.end();
    },
  };
}
