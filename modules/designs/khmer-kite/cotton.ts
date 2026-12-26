import { clamp, mix } from "./film";

/** What is drawn on a canvas in every scene: the pale cotton lines, and the kites' long paper tails. */

export type Point = { x: number; y: number };
export const along = (a: Point, b: Point, t: number): Point => ({ x: mix(a.x, b.x, t), y: mix(a.y, b.y, t) });
export const cubic = (a: Point, b: Point, c: Point, d: Point, t: number): Point => {
  const u = 1 - t, p = u * u * u, q = 3 * u * u * t, r = 3 * u * t * t, s = t * t * t;
  return { x: p * a.x + q * b.x + r * c.x + s * d.x, y: p * a.y + q * b.y + r * c.y + s * d.y };
};
export const sampled = (n: number, at: (t: number) => Point) => Array.from({ length: n + 1 }, (_, i) => at(i / n));

/** A smooth curve through every one of `points` (centripetal Catmull-Rom, so that near ones make no loops). */
export function through(points: Point[], per = 12): Point[] {
  const p = points.filter((q, i) => i === 0 || Math.hypot(q.x - points[i - 1].x, q.y - points[i - 1].y) > 0.5);
  if (p.length < 3) return p;
  const out: Point[] = [], gap = (a: Point, b: Point) => Math.max(0.001, Math.sqrt(Math.hypot(b.x - a.x, b.y - a.y)));
  for (let i = 0; i < p.length - 1; i++) {
    const b = p[i], c = p[i + 1], a = p[i - 1] ?? { x: 2 * b.x - c.x, y: 2 * b.y - c.y }, d = p[i + 2] ?? { x: 2 * c.x - b.x, y: 2 * c.y - b.y };
    const t1 = gap(a, b), t2 = gap(b, c), t3 = gap(c, d);
    const tan = (k: "x" | "y") => [
      t2 * ((b[k] - a[k]) / t1 - (c[k] - a[k]) / (t1 + t2) + (c[k] - b[k]) / t2),
      t2 * ((c[k] - b[k]) / t2 - (d[k] - b[k]) / (t2 + t3) + (d[k] - c[k]) / t3),
    ];
    const [x1, x2] = tan("x"), [y1, y2] = tan("y");
    for (let j = 0; j < per; j++) {
      const t = j / per, h1 = 2 * t ** 3 - 3 * t * t + 1, h2 = t ** 3 - 2 * t * t + t, h3 = -2 * t ** 3 + 3 * t * t, h4 = t ** 3 - t * t;
      out.push({ x: h1 * b.x + h2 * x1 + h3 * c.x + h4 * x2, y: h1 * b.y + h2 * y1 + h3 * c.y + h4 * y2 });
    }
  }
  out.push(p[p.length - 1]);
  return out;
}

/** Fits a canvas to its scene, at most twice the CSS size. */
export function fitCanvas(canvas: HTMLCanvasElement, w: number, h: number) {
  const dpr = Math.min(window.devicePixelRatio || 1, w > 760 ? 1.5 : 2);
  canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
  return dpr;
}

/** One cotton line: a faint darker edge, so that it is seen on cloud and paper too, the pale thread, and its twist. */
export function drawLine(pen: CanvasRenderingContext2D, points: Point[], width = 1.5, alpha = 1) {
  if (points.length < 2) return;
  pen.beginPath();
  points.forEach((p, i) => (i ? pen.lineTo(p.x, p.y) : pen.moveTo(p.x, p.y)));
  pen.lineCap = pen.lineJoin = "round";
  for (const [colour, more, dash] of [["rgb(58 72 92 / 42%)", 1.1, []], ["#fffaf0", 0, []], ["rgb(150 128 92 / 45%)", -0.7, [1.6, 2.6]]] as [string, number, number[]][]) {
    pen.globalAlpha = alpha;
    pen.strokeStyle = colour;
    pen.lineWidth = Math.max(0.5, width + more);
    pen.setLineDash(dash);
    pen.stroke();
  }
  pen.setLineDash([]);
  pen.globalAlpha = 1;
}

/**
 * A kite's two paper tails. `foot(late)` is where the kite's foot was `late` seconds ago: each
 * part of a tail follows the part above it a moment later, so in a flight they trail behind the
 * way it came. A wave runs from the foot out to the tip and grows on its way.
 */
export function drawTails(pen: CanvasRenderingContext2D, foot: (late: number) => Point, { long, apart, broad, lean, t, force, late = 0.7, edge = "rgb(134 116 86 / 60%)" }: { long: number; apart: number; broad: number; lean: number; t: number; force: number; late?: number; edge?: string }) {
  const n = 34;
  for (const side of [-1, 1]) {
    const mid: Point[] = [], half: number[] = [];
    for (let i = 0; i <= n; i++) {
      const s = i / n, from = foot(s * late), wave = Math.sin(s * 7.2 - t * 2.3 + side * 0.5) * 0.042 + Math.sin(s * 13 - t * 3.4 + side) * 0.012;
      const out = s * Math.sin(lean * (0.55 + 0.45 * force)) * (0.55 + 0.45 * s), down = s * Math.cos(lean);
      mid.push({ x: from.x + side * apart + long * (out + wave * s * (0.6 + 0.5 * force)), y: from.y + long * down });
      // Paper that turns a little on its way: now broad, now nearly on edge.
      half.push((broad / 2) * (0.62 + 0.38 * Math.cos(s * 9 - t * 1.6 + side * 0.9)));
    }
    const left: Point[] = [], right: Point[] = [];
    mid.forEach((p, i) => {
      const a = mid[Math.max(0, i - 1)], b = mid[Math.min(n, i + 1)], d = Math.hypot(b.x - a.x, b.y - a.y) || 1, nx = (-(b.y - a.y) / d) * half[i], ny = ((b.x - a.x) / d) * half[i];
      left.push({ x: p.x + nx, y: p.y + ny }); right.push({ x: p.x - nx, y: p.y - ny });
    });
    const tip = mid[n], end = mid[n - 1];
    pen.beginPath();
    left.forEach((p, i) => (i ? pen.lineTo(p.x, p.y) : pen.moveTo(p.x, p.y)));
    pen.lineTo(mix(end.x, tip.x, 0.2), mix(end.y, tip.y, 0.2));
    right.reverse().forEach((p) => pen.lineTo(p.x, p.y));
    pen.closePath();
    const wash = pen.createLinearGradient(mid[0].x - broad, 0, mid[0].x + broad + long * 0.2, 0);
    wash.addColorStop(0, "#fffdf6"); wash.addColorStop(1, "#efe6d2");
    pen.fillStyle = wash; pen.globalAlpha = 0.96; pen.fill();
    pen.strokeStyle = edge; pen.lineWidth = clamp(broad * 0.09, 0.4, 0.9); pen.globalAlpha = 0.6; pen.stroke();
    pen.globalAlpha = 1;
  }
}
