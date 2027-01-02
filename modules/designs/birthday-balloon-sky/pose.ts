import { clamp, mix } from "@/modules/designs/shared/film";

/**
 * The party balloons on their cords, at any moment of the opening. Lengths are hundredths of the basket's
 * picture's width; its height is `TALL`. Each cord runs from the bunch's knot, through a fixed brass eye on the
 * rail, to a wooden bead on its free tail. What goes up above the eye comes from the tail below it: nothing stretches.
 */
export const TALL = 107.14;

/** Milliseconds of the opening: the loop lets go, each bunch rises and is caught, and they swing until they hang still. */
export const TIMES = { leave: 180, left: 1240, right: 1480, still: 2100, end: 2500 } as const;

export type Side = "left" | "right";
type Balloon = {
  art: "b-pink" | "b-lemon" | "b-blue" | "b-white" | "b-coral" | "b-mint";
  /** Its neck in its picture (share of the width). */ neck: number;
  /** Its own string, its width, and its angle before and after. */ string: number;
  size: number;
  from: number;
  to: number;
};
type Bunch = {
  eye: readonly [number, number];
  /** From, to: how much cord is above the eye, and how far it leans (degrees). */ cord: readonly [number, number];
  lean: readonly [number, number];
  start: number;
  stop: number;
  balloons: readonly Balloon[];
};

/** In the order they are drawn: those farther back first. */
export const BUNCHES: Record<Side, Bunch> = {
  left: {
    eye: [10.9, 35.6],
    cord: [43, 80],
    lean: [21, -9],
    start: TIMES.leave,
    stop: TIMES.left,
    balloons: [
      { art: "b-white", neck: 0.5, string: 27, size: 35, from: 1, to: 2 },
      { art: "b-lemon", neck: 0.474, string: 21, size: 37, from: -29, to: -8 },
      { art: "b-blue", neck: 0.554, string: 13, size: 36, from: 27, to: 4 },
    ],
  },
  right: {
    eye: [89.1, 35.6],
    cord: [35, 77],
    lean: [-19, 9],
    start: TIMES.leave + 110,
    stop: TIMES.right,
    balloons: [
      { art: "b-mint", neck: 0.49, string: 30, size: 34, from: 9, to: 4 },
      { art: "b-blue", neck: 0.554, string: 27, size: 34, from: -18, to: -3 },
      { art: "b-coral", neck: 0.585, string: 16, size: 37, from: 32, to: 10 },
      { art: "b-white", neck: 0.5, string: 9, size: 35, from: -33, to: -5 },
    ],
  },
};
/** Under its eye, the bead's own half height. */
const SEAT = 3.1;

export type Pose = { knot: [number, number]; cord: string; tail: string; bead: number; turns: number[] };

/** One bunch at `t` ms after the tap (0: closed, TIMES.end: open). */
export function pose(side: Side, t: number): Pose {
  const b = BUNCHES[side],
    out = side === "left" ? -1 : 1,
    p = clamp((t - b.start) / (b.stop - b.start));
  // Slow to leave, still under way when the bead meets the brass.
  const s = p * p * (2.3 - 1.3 * p),
    after = clamp((t - b.stop) / (TIMES.end - b.stop)),
    sway = t >= b.stop ? Math.sin(after * Math.PI * 2) * (1 - after) ** 2 : 0;
  const long = mix(b.cord[0], b.cord[1], s),
    lean = mix(b.lean[0], b.lean[1], s) + sway * 2.4 * out,
    rad = (lean * Math.PI) / 180;
  const knot: [number, number] = [b.eye[0] + Math.sin(rad) * long, b.eye[1] - Math.cos(rad) * long];
  // The cord bows a little outward while it runs, and is straight once it is caught.
  const bow = out * 5 * Math.sin(p * Math.PI) ** 0.8 * (1 - p * 0.4) + out * (1 - p) * 1.6,
    mid = [(b.eye[0] + knot[0]) / 2 + bow, (b.eye[1] + knot[1]) / 2];
  const bead = b.eye[1] + SEAT + b.cord[1] - long;
  const drag = Math.sin(p * Math.PI) * -5 * out;
  return {
    knot,
    bead,
    cord: `M${b.eye[0]} ${b.eye[1]}Q${mid[0].toFixed(2)} ${mid[1].toFixed(2)} ${knot[0].toFixed(2)} ${knot[1].toFixed(2)}`,
    tail: `M${b.eye[0]} ${b.eye[1]}V${(bead - 1).toFixed(2)}`,
    turns: b.balloons.map((x, i) => mix(x.from, x.to, s) + drag * (0.7 + i * 0.25) + sway * (2.6 + i * 0.9) * out),
  };
}
