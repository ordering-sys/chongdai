import { clamp, mix } from "./film";

/**
 * The shape of "The Sapphire Prism": eight bevels round a window. Their inner corners lie
 * either all round the photograph (open) or in an uneven opening on it (closed), and slide
 * between the two; the outer corners stay on the gold setting, so there is never a gap.
 */
export type Point = readonly [number, number];
export type Box = { x: number; y: number; w: number; h: number };

/** Along each side of the photograph, clockwise from its upper left corner. Uneven, as a stone is cut by hand. */
const ROUND: Point[] = [[0, 0], [0.42, 0], [1, 0], [1, 0.38], [1, 1], [0.6, 1], [0, 1], [0, 0.57]];
/** The closed opening, in halves of its own size from its middle. */
const SHUT: Point[] = [[-0.7, -0.58], [-0.08, -1], [0.78, -0.64], [1, 0.06], [0.64, 0.76], [0.14, 1], [-0.62, 0.72], [-1, 0.02]];
/** How far out each outer corner lies, in shares of the setting's breadth. */
const OUT: Point[] = [[-0.74, -0.7], [0, -1.12], [0.8, -0.74], [1.1, 0], [0.7, 0.76], [0, 1.14], [-0.78, 0.7], [-1.1, 0]];

/** Closed, the opening is well inside both of the photographs that change places in it. */
export const shutOf = (a: Box, b: Box) => ({ w: Math.min(a.w, b.w) * 0.36, h: Math.min(a.h, b.h) * 0.34 });

/** The bevels' corners: `upper` and `sides` say how far open they are, `m` is the setting's breadth. */
export function cut(r: Box, m: Point, shut: { w: number; h: number }, upper: number, sides: number) {
  const pad = 3, cx = r.x + r.w / 2, cy = r.y + r.h * 0.44;
  const inner = ROUND.map(([u, v], i): Point => [
    // A corner on an upright side moves sideways with the sides, one on a level side up and down with the upper and lower bevels.
    mix(cx + SHUT[i][0] * shut.w, r.x - pad + u * (r.w + pad * 2), i === 1 || i === 5 ? upper : sides),
    mix(cy + SHUT[i][1] * shut.h, r.y - pad + v * (r.h + pad * 2), i === 3 || i === 7 ? sides : upper),
  ]);
  const outer = ROUND.map(([u, v], i): Point => [r.x + u * r.w + OUT[i][0] * m[0], r.y + v * r.h + OUT[i][1] * m[1]]);
  return { inner, outer };
}

/** The part of a shape on one side of the line `n · p = d`. */
export function side(shape: readonly Point[], n: Point, d: number, below: boolean): Point[] {
  const of = (p: Point) => (n[0] * p[0] + n[1] * p[1] - d) * (below ? 1 : -1), out: Point[] = [];
  shape.forEach((p, i) => {
    const q = shape[(i + 1) % shape.length], a = of(p), b = of(q);
    if (a <= 0) out.push(p);
    if (a < 0 !== b < 0) { const t = clamp(a / (a - b)); out.push([mix(p[0], q[0], t), mix(p[1], q[1], t)]); }
  });
  return out;
}
