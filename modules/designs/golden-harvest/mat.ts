import { clamp } from "./film";
import { ART } from "./palette";

/** A place in the mat, in CSS px from its upper left corner. */
export type Hole = { x: number; y: number; w: number; h: number };
export type Mat = { size: (w: number, h: number, cell: number, holes: Hole[]) => void; draw: (open: number) => void };

/** How many of the eight strips there are in the picture (ART.strips), and in which order they lie beside each other. */
const STRIPS = 8, ACROSS = [0, 4, 2, 6, 1, 5, 3, 7], UP = [2, 5, 0, 3, 6, 1, 4, 7];
/** Each strip goes for this long; the first of its kind sets off at 0 and the last at `SPREAD`. The cross strips begin after most uprights. */
const GOES = 0.32, SPREAD = 0.3, CROSS = 0.38;

let picture: Promise<HTMLImageElement | null> | undefined;
/** The strips' picture, fetched once, when the first mat comes near. */
export function stripsPicture() {
  picture ??= new Promise((done) => {
    const img = new Image();
    img.onload = () => done(img);
    img.onerror = () => { picture = undefined; done(null); };
    img.src = ART.strips;
  });
  return picture;
}

/** Where the strips lie side by side over a length: about one `cell` broad each, with a joint at every edge of a hole, so that what stays round it ends there exactly. */
function lay(long: number, cell: number, edges: number[]) {
  const cuts = [0];
  for (const e of [...edges, long].sort((a, b) => a - b)) if (e - cuts[cuts.length - 1] > cell * 0.4) cuts.push(e);
  cuts[cuts.length - 1] = long;
  return cuts.slice(1).flatMap((to, k) => {
    const from = cuts[k], n = Math.max(1, Math.round((to - from) / cell));
    return Array.from({ length: n }, (_, i): [number, number] => { const a = Math.round(from + ((to - from) * i) / n); return [a, Math.round(from + ((to - from) * (i + 1)) / n) - a]; });
  });
}

const smooth = (t: number) => t * t * (3 - 2 * t);

/** When a strip sets off (0 to 1), by its place: from one side, from the middle, from both edges, or one half and then the other. Another way for each photograph. */
function turn(i: number, n: number, way: number) {
  const t = n > 1 ? i / (n - 1) : 0;
  if (way === 0) return t;
  if (way === 1) return Math.abs(t - 0.5) * 2;
  if (way === 2) return 1 - Math.abs(t - 0.5) * 2;
  return i % 2 ? 0.5 + t / 2 : (1 - t) / 2;
}

/**
 * One mat of palm-leaf strips over a photograph, woven two over and two under: at every
 * crossing the strip that is on top there is drawn on top, with its shadow on the other, so
 * the pattern stays true while the strips slide along themselves. What lies over a hole slides
 * out, first the uprights, up or down, then the cross strips, left or right; the rest and the
 * strips' own ends stay round it as a woven border. `open` is all there is to it: 0 is a whole
 * mat and 1 a clear photograph, and every moment between them has its own picture.
 */
export function weave(canvas: HTMLCanvasElement, strips: HTMLImageElement, way: number): Mat {
  const ctx = canvas.getContext("2d")!;
  /** Where a last row has fewer photographs than the others, strips slide away from places without one: the same mat lies still under them there. */
  let uneven = false, under: HTMLCanvasElement | null = null, open: { x: number; y: number; r: number; b: number }[] = [];
  type Strip = { at: number; broad: number; sprite: HTMLCanvasElement; way: number; far: number; off: number };
  let w = 0, h = 0, cw = 1, ch = 1, ups: Strip[] = [], cross: Strip[] = [], drawn = -1;
  let ends: Record<"top" | "bottom" | "left" | "right", HTMLCanvasElement>;

  const sheet = (sw: number, sh: number, paint: (c: CanvasRenderingContext2D) => void) => {
    const c = document.createElement("canvas");
    c.width = Math.max(1, Math.round(sw)); c.height = Math.max(1, Math.round(sh));
    paint(c.getContext("2d")!);
    return c;
  };

  return {
    size(width, height, cell, holes) {
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      w = Math.round(width * dpr); h = Math.round(height * dpr);
      canvas.width = w; canvas.height = h;
      cw = ch = cell * dpr;
      const tall = strips.naturalHeight / STRIPS, long = Math.max(w, h);
      const across = Array.from({ length: STRIPS }, (_, k) => sheet(w, ch, (c) => c.drawImage(strips, 0, k * tall, strips.naturalWidth * (w / long), tall, 0, 0, w, Math.round(ch))));
      const up = Array.from({ length: STRIPS }, (_, k) => sheet(cw, h, (c) => { c.translate(Math.round(cw), 0); c.rotate(Math.PI / 2); c.drawImage(strips, 0, k * tall, strips.naturalWidth * (h / long), tall, 0, 0, h, Math.round(cw)); }));
      const inside = holes.map((o) => ({ x: o.x * dpr, y: o.y * dpr, r: (o.x + o.w) * dpr, b: (o.y + o.h) * dpr }));
      // A strip that lies over a hole goes as far as the hole's edge: its end stays in the border.
      const columns = lay(w, cw, inside.flatMap((o) => [o.x, o.r])), rows = lay(h, ch, inside.flatMap((o) => [o.y, o.b]));
      ups = columns.map(([at, broad], i) => {
        const over = inside.filter((o) => o.x < at + broad - 2 && o.r > at + 2), dir = (i + (way >> 1)) % 2 ? 1 : -1;
        return { at, broad, sprite: up[UP[(i + way) % STRIPS]], way: dir, far: !over.length ? 0 : dir < 0 ? h - Math.min(...over.map((o) => o.y)) : Math.max(...over.map((o) => o.b)), off: turn(i, columns.length, way) * SPREAD };
      });
      cross = rows.map(([at, broad], j) => {
        const over = inside.filter((o) => o.y < at + broad - 2 && o.b > at + 2), dir = (j + way) % 2 ? 1 : -1;
        return { at, broad, sprite: across[ACROSS[(j + way) % STRIPS]], way: dir, far: !over.length ? 0 : dir < 0 ? w - Math.min(...over.map((o) => o.x)) : Math.max(...over.map((o) => o.r)), off: CROSS + turn(j, rows.length, (way + 1) % 4) * SPREAD };
      });
      open = inside; under = null;
      uneven = ups.some((u) => u.far > 0 && cross.some((c) => c.far > 0 && !inside.some((o) => o.x < u.at + u.broad - 2 && o.r > u.at + 2 && o.y < c.at + c.broad - 2 && o.b > c.at + 2)));
      const edge = (x0: number, y0: number, x1: number, y1: number) => sheet(cw + 1, ch + 1, (c) => {
        const g = c.createLinearGradient(x0 * cw, y0 * ch, x1 * cw, y1 * ch);
        g.addColorStop(0, "rgb(44 26 6 / 52%)"); g.addColorStop(0.16, "rgb(44 26 6 / 22%)"); g.addColorStop(0.55, "rgb(44 26 6 / 0%)");
        c.fillStyle = g; c.fillRect(0, 0, cw + 1, ch + 1);
      });
      ends = { top: edge(0, 0, 0, 1), bottom: edge(0, 1, 0, 0), left: edge(0, 0, 1, 0), right: edge(1, 0, 0, 0) };
      drawn = -1;
    },
    draw(part) {
      if (part === drawn || !ups.length) return;
      if (uneven && !under && part > 0) {
        this.draw(0);
        under = sheet(w, h, (c) => { c.drawImage(canvas, 0, 0); for (const o of open) c.clearRect(o.x, o.y, o.r - o.x, o.b - o.y); });
      }
      drawn = part;
      ctx.clearRect(0, 0, w, h);
      if (under && part > 0) ctx.drawImage(under, 0, 0);
      const gone = (s: Strip) => s.way * s.far * smooth(clamp((part - s.off) / GOES));
      const upAt = ups.map(gone), crossAt = cross.map(gone);
      /** Whether a strip that has slid by `d` still covers a whole cell from `a` to `b`, of a length `n`. */
      const there = (d: number, a: number, b: number, n: number) => b > d + 1 && a < d + n - 1;
      ups.forEach((s, i) => { if (Math.abs(upAt[i]) < h) ctx.drawImage(s.sprite, s.at, upAt[i], s.broad, h); });
      cross.forEach((s, j) => {
        if (Math.abs(crossAt[j]) >= w) return;
        // Its shadow falls on the uprights only: nothing is laid over the photograph.
        ctx.globalCompositeOperation = "source-atop";
        ctx.fillStyle = "rgb(44 26 6 / 26%)";
        const from = Math.max(0, crossAt[j]), to = Math.min(w, w + crossAt[j]);
        ctx.fillRect(from, s.at - ch * 0.1, to - from, s.broad + ch * 0.22);
        ctx.globalCompositeOperation = "source-over";
        ctx.drawImage(s.sprite, crossAt[j], s.at, w, s.broad);
      });
      ctx.globalCompositeOperation = "source-atop";
      for (let j = 0; j < cross.length; j++) for (let i = 0; i < ups.length; i++) {
        const { at: x, broad: bw } = ups[i], { at: y, broad: bh } = cross[j], k = (i + j) & 3;
        const up = there(upAt[i], y, y + bh, h), over = there(crossAt[j], x, x + bw, w);
        if (!up || !over) continue;
        if (k > 1) { ctx.drawImage(k === 2 ? ends.left : ends.right, x, y, bw, bh); continue; }
        const top = Math.max(y, upAt[i]), end = Math.min(y + bh, upAt[i] + h), high = end - top;
        if (high <= 0) continue;
        ctx.fillStyle = "rgb(44 26 6 / 26%)";
        ctx.fillRect(x - cw * 0.1, top, bw + cw * 0.22, high);
        const s = ups[i].sprite;
        ctx.drawImage(s, 0, top - upAt[i], s.width, high, x, top, bw, high);
        ctx.drawImage(k === 0 ? ends.top : ends.bottom, x, y, bw, bh);
      }
      ctx.globalCompositeOperation = "source-over";
    },
  };
}
