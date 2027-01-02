import { clamp, drawn, mix, wind } from "@/modules/designs/shared/film";

/**
 * The photographs in the air, each carried by its own bunch of balloons. Two of them go round each other: the one in
 * front drifts aside and back, and the one behind comes forward. One angle drives the places of both prints, their
 * shadows and which one is in front; the balloons lean behind the way their print is going. `u` is how far the half
 * turn has gone (0–1), with a slow middle where the two prints hang side by side. Backwards is the same turn undone.
 */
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
/** How far they swing to the sides, and how far to the right the print behind shows its edge. */
const REACH = 0.24,
  EDGE = 0.262;
/** Room for the balloons over a print, in front (share of the stage's width). */
const OVER = 0.25,
  DROP = 0.085;

type Place = { x: number; y: number; s: number; z: number };
/** Where a print hangs when its side of the turn is at angle `a` (0: in front). `way`: 1 when the one in front leaves to the left. */
export function place(a: number, way: 1 | -1): Place {
  const z = Math.cos(a),
    back = clamp(-z),
    w = z > 0 ? mix(EVEN, NEAR, z ** 1.25) : mix(EVEN, FAR, back),
    rest = clamp((back - 0.45) / 0.55);
  const s = w / NEAR,
    x = 0.5 - way * Math.sin(a) * REACH + rest * rest * (3 - 2 * rest) * EDGE;
  return { x, z, s, y: OVER - z * 0.014 + DROP * (0.35 + 0.65 * s) };
}

const STEPS = 48;
export type Card = "a" | "b";

/** Draws the mobile at any moment of a turn. `front` is the card in front at `u` = 0. */
export function rigging(stage: HTMLElement) {
  const one = (q: string) => stage.querySelector<HTMLElement>(q);
  const cards = { a: one('[data-card="a"]')!, b: one('[data-card="b"]')! },
    shades = { a: one('[data-shade="a"]'), b: one('[data-shade="b"]') };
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
    for (const c of ["a", "b"] as const) {
      // Left behind a little: they lean away from where their print is going, and stand up again when it stops.
      const speed = (u: number) => (spot(c, clamp(u + 0.03)).x - spot(c, clamp(u - 0.03)).x) / 0.06;
      films.push(
        wind(
          cards[c].querySelector(".bs-carried"),
          drawn((u) => ({ transform: `rotate(${clamp(speed(u) * -14, -15, 15).toFixed(2)}deg)` }), STEPS),
        ),
      );
    }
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
