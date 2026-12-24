/**
 * One coordinate system for the two orbits, the stars on them, the opening and the
 * comet. The stage is 400 units wide with its middle at 0, 0; y goes down. The rings'
 * images, the svg over them and every keyframe below use the same numbers.
 */
export const RING = { a: 200, b: 130 } as const;
/** How far each ring is turned (degrees): almost level on the cover, where the names stand inside them, and crossed round the portrait. */
export const TILT = { cover: 7, open: 36 } as const;
/** Half the portrait's size. */
export const PRINT = { x: 132, y: 168 } as const;

const rad = (d: number) => (d * Math.PI) / 180;
export type XY = { x: number; y: number };

/** The point at `at` degrees along a ring turned by `tilt`. */
export function onRing(at: number, tilt: number): XY {
  const x = RING.a * Math.cos(rad(at)), y = RING.b * Math.sin(rad(at)), c = Math.cos(rad(tilt)), s = Math.sin(rad(tilt));
  return { x: x * c - y * s, y: x * s + y * c };
}

/**
 * The first star (champagne) travels on ring B from high on the left, over the top, to
 * the right; the second (blush) on ring A from low on the right, up and over to the
 * left. They pass each other at the top.
 */
const WAY = { first: [215, 354], second: [35, -174] } as const;

const smooth = (from: number, to: number, t: number) => { const k = Math.min(1, Math.max(0, (t - from) / (to - from))); return k * k * (3 - 2 * k); };
const mix = (a: number, b: number, k: number) => a + (b - a) * k;

/** Seconds from the tap to the last frame. GuestShell removes the doors just after (Doors.tsx). */
export const OPENING = 2.5;
const turned = (t: number) => mix(TILT.cover, TILT.open, smooth(1.5, 2.45, t));
const travelled = (t: number) => smooth(0.35, 2.45, t);

export const firstStar = (t: number) => onRing(mix(...WAY.first, travelled(t)), -turned(t));
export const secondStar = (t: number) => onRing(mix(...WAY.second, travelled(t)), turned(t));

/** Where both stars wait on the cover, and where they rest beside the portrait. */
export const STARS = { cover: [firstStar(0), secondStar(0)], open: [firstStar(OPENING), secondStar(OPENING)] } as const;

export const place = ({ x, y }: XY) => `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;

const STEPS = 50;
const frames = (name: string, at: (t: number) => string) =>
  `@keyframes ${name}{${Array.from({ length: STEPS + 1 }, (_, i) => `${((i * 100) / STEPS).toFixed(0)}%{transform:${at((i / STEPS) * OPENING)}}`).join("")}}`;

/** The opening's paths as CSS keyframes, worked out once from the numbers above. Rings and stars are sampled at the same moments, so a star never leaves its ring. */
export const OPENING_KEYFRAMES = [
  frames("cl-open-first", (t) => place(firstStar(t))),
  frames("cl-open-second", (t) => place(secondStar(t))),
  frames("cl-open-ring-a", (t) => `rotate(${turned(t).toFixed(2)}deg)`),
  frames("cl-open-ring-b", (t) => `rotate(${(-turned(t)).toFixed(2)}deg)`),
].join("");

/** The comet's way: past the second star on the left, along the upper rim of the orbits and the portrait, below the title, past the first on the right. */
export function cometPath(steps = 24) {
  const [first] = STARS.open, top = -PRINT.y + 2, bend = (first.y - top) / first.x ** 2;
  return Array.from({ length: steps + 1 }, (_, i) => {
    const x = mix(-first.x - 46, first.x + 40, i / steps);
    return { transform: `${place({ x, y: top + bend * x * x })} rotate(${((Math.atan(2 * bend * x) * 180) / Math.PI).toFixed(1)}deg)`, offset: i / steps };
  });
}
