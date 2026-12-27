import { cut, shutOf, side, type Box, type Point } from "./facets";
import { clamp, cue, ease, held, mix } from "./film";
import { ART } from "./palette";

/** When the first photograph's part begins: before the scene stands still, so the bevels part as the guest arrives. */
const FIRST = -0.34;
/** What is left for the light after the last photograph (in screens). */
const TAIL = 0.42;
/** A photograph's moments, as shares of its own part: the upper and lower bevels part, then the sides; it stands clear; the light goes on. */
const UPPER = 0.18, SIDES = 0.32, CLEAR = 0.82, SHUT = 0.91;
/** Across the opening, the way the light brings the next photograph. */
const SWEEP: Point = [0.87, 0.493];

/** How long each photograph has, and all of them (in screens). Many of them go by faster. It depends only on how many there are, because the parts below must not move. */
export function plan(n: number) {
  const each = n > 12 ? Math.max(0.58, 9 / n) : n > 6 ? Math.max(0.74, 7.4 / n) : 1.24;
  return { each, long: n === 1 ? 0.3 : FIRST + (n - 1 + CLEAR) * each + TAIL };
}

export type PrismFilm = {
  /** Takes the page to the moment a photograph is clear. */
  go: (index: number) => void;
  /** Whether a photograph is the one in the window, and clear. */
  clear: (index: number) => boolean;
  /** A photograph has come, or can't be shown (null). */
  ready: (index: number, img: HTMLImageElement | null) => void;
  stop: () => void;
};

const path = (pen: CanvasRenderingContext2D, shape: readonly Point[]) => { pen.beginPath(); shape.forEach(([x, y], i) => (i ? pen.lineTo(x, y) : pen.moveTo(x, y))); pen.closePath(); };

/**
 * "The Sapphire Prism". The scene is held, and one window is cut into a large sapphire in a
 * gold setting. As the page goes by its bevels slide apart round a photograph, stand still
 * while it is looked at, and come in again over its edges while a line of light crosses the
 * opening and leaves the next photograph behind it: there is always one to see. Nothing is ever
 * laid over a photograph that stands clear. Everything follows from where the page is, so on
 * the way up the bevels go back the way they came.
 */
export function prismFilm(reel: HTMLElement, stage: HTMLElement, n: number, arrive: (index: number) => void): PrismFilm {
  const part = <T extends HTMLElement>(name: string) => stage.querySelector<T>(name)!;
  const canvas = part<HTMLCanvasElement>(".sn-facets"), pen = canvas.getContext("2d")!, edge = part(".sn-prism-edge"), hall = part(".sn-prism-hall"), title = part(".sn-prism-title"), count = part(".sn-prism-count");
  const shots = [...stage.querySelectorAll<HTMLElement>(".sn-shot")], shapes = Array.from({ length: n }, () => 0.8), gone = new Set<number>();
  const { each, long } = plan(n);
  let slots: { i: number; r: Box }[] = [], w = 1, h = 1, m: Point = [30, 30], from: Point = [0, 0], dpr = 1, at = 0, index = -1, over = false, stones: HTMLCanvasElement[] = [], grain = 1;
  reel.style.setProperty("--len", long.toFixed(3));

  /** The rendered crystal at the size it is drawn, so that no frame has to scale it down. */
  const crystals = ART.crystal.map((src) => { const img = new Image(); img.decoding = "async"; img.onload = () => { if (!over) { cutStones(); draw(at); } }; img.src = src; return img; });
  const cutStones = () => {
    if (!crystals.every((c) => c.complete && c.naturalWidth)) return;
    stones = crystals.map((img) => { const c = document.createElement("canvas"); c.width = c.height = Math.max(1, Math.round(grain * dpr)); c.getContext("2d")!.drawImage(img, 0, 0, c.width, c.height); return c; });
  };

  const layout = () => {
    w = stage.offsetWidth; h = stage.offsetHeight;
    const wide = w >= 760, foot = parseFloat(getComputedStyle(count).bottom) + count.offsetHeight + 4, top = title.offsetTop + title.offsetHeight + 8, my = clamp(h * 0.042, 24, 46);
    const room = Math.max(120, h - top - foot - my * 2.2), broad = w * (wide ? 0.66 : 0.82);
    slots = shapes.flatMap((shape, i) => {
      if (gone.has(i)) return [];
      const high = Math.min(room, broad / shape), r = { w: high * shape, h: high, x: (w - high * shape) / 2, y: top + my * 1.1 + (room - high) / 2 };
      const s = shots[i].style;
      s.left = `${r.x}px`; s.top = `${r.y}px`; s.width = `${r.w}px`; s.height = `${r.h}px`;
      return [{ i, r }];
    });
    const most = Math.max(...slots.map((s) => s.r.w), 1), tall = Math.max(...slots.map((s) => s.r.h), 1);
    // On a wide screen the bevels reach out towards the arches. The stone is cut for the scene, not for the photographs that
    // have come in so far, so that it is the same stone on the way back.
    m = [wide ? clamp((w - Math.min(broad, room * 1.45)) * 0.2, 54, 230) : clamp(w * 0.076, 20, 34), my];
    const box = { w: Math.min(w, most + m[0] * 2.4 + 24), h: Math.min(h, tall + my * 2.5 + 24) };
    from = [(w - box.w) / 2, top + my * 1.1 + (room - box.h) / 2];
    dpr = Math.min(window.devicePixelRatio || 1, wide ? 1.25 : 2);
    canvas.width = Math.round(box.w * dpr); canvas.height = Math.round(box.h * dpr);
    canvas.style.width = `${box.w}px`; canvas.style.height = `${box.h}px`; canvas.style.left = `${from[0]}px`; canvas.style.top = `${from[1]}px`;
    const next = Math.max(broad + m[0], room + my);
    if (Math.abs(next - grain) > 1) { grain = next; cutStones(); }
  };

  const facets = (inner: Point[], outer: Point[], light: number, flash: number) => {
    const middle = (s: readonly Point[]): Point => [s.reduce((a, p) => a + p[0], 0) / s.length, s.reduce((a, p) => a + p[1], 0) / s.length];
    const c = middle(outer);
    for (let i = 0; i < 8; i++) {
      const k = (i + 1) % 8, quad = [inner[i], inner[k], outer[k], outer[i]], q = middle(quad), ridge = (a: Point, b: Point): Point => [mix(a[0], b[0], 0.34), mix(a[1], b[1], 0.34)];
      // The bevel turned to the moon is the bright one; that goes round as the page goes by.
      const turned = Math.max(0, Math.cos(Math.atan2(q[1] - c[1], q[0] - c[0]) - light)), lit = turned * turned;
      for (const strip of [0, 1]) {
        const shape = strip ? [inner[i], inner[k], ridge(inner[k], outer[k]), ridge(inner[i], outer[i])] : quad;
        pen.save();
        path(pen, shape); pen.clip();
        const stone = stones[(i + strip) % 2];
        if (stone) { pen.translate(q[0], q[1]); pen.rotate(i * 0.785 + strip * 2.1); pen.drawImage(stone, -grain / 2, -grain / 2, grain, grain); pen.rotate(-(i * 0.785 + strip * 2.1)); pen.translate(-q[0], -q[1]); }
        else { pen.fillStyle = "#17386f"; pen.fill(); }
        const a = middle([inner[i], inner[k]]), b = middle([outer[i], outer[k]]), shade = pen.createLinearGradient(b[0], b[1], a[0], a[1]);
        shade.addColorStop(0, `rgba(5,14,34,${(0.74 - lit * 0.34).toFixed(3)})`); shade.addColorStop(0.55, `rgba(9,26,62,${(0.42 - lit * 0.3).toFixed(3)})`); shade.addColorStop(1, `rgba(8,22,52,${(strip ? 0.12 : 0.5).toFixed(3)})`);
        pen.fillStyle = shade; pen.fill();
        const shine = lit * (strip ? 0.34 : 0.2) + flash * (0.16 + lit * 0.4);
        if (shine > 0.01) { pen.globalCompositeOperation = "screen"; pen.fillStyle = `rgba(150,190,255,${shine.toFixed(3)})`; pen.fill(); }
        pen.restore();
      }
      // The cut itself: a bright line where two bevels meet, and a finer one along the ridge.
      pen.lineWidth = 1.1; pen.strokeStyle = `rgba(214,230,255,${(0.34 + lit * 0.5).toFixed(3)})`;
      pen.beginPath(); pen.moveTo(...inner[i]); pen.lineTo(...outer[i]); pen.stroke();
      pen.lineWidth = 0.8; pen.strokeStyle = `rgba(196,216,255,${(0.2 + lit * 0.4).toFixed(3)})`;
      pen.beginPath(); pen.moveTo(...ridge(inner[i], outer[i])); pen.lineTo(...ridge(inner[k], outer[k])); pen.stroke();
    }
  };

  /** Polished gold along a shape: its shadow, the metal, and the light on it. */
  const gold = (shape: readonly Point[], r: Box, breadth: number, run: number) => {
    const metal = pen.createLinearGradient(r.x - 40, r.y, r.x + r.w + 40, r.y + r.h);
    for (const [stop, colour] of [[0, "#8a6420"], [0.2, "#e8c872"], [0.36, "#c9a24b"], [0.52, "#fff0c4"], [0.62, "#c9a24b"], [0.82, "#8a6420"], [1, "#e8c872"]] as const) metal.addColorStop(clamp(stop * 0.8 + run), colour);
    pen.lineJoin = "round";
    path(pen, shape);
    pen.lineWidth = breadth + 2.4; pen.strokeStyle = "rgba(3,9,24,0.72)"; pen.stroke();
    pen.lineWidth = breadth; pen.strokeStyle = metal; pen.stroke();
    pen.lineWidth = breadth * 0.26; pen.strokeStyle = "rgba(255,250,228,0.72)"; pen.stroke();
  };

  const clip = (s: (typeof slots)[number], shape: Point[] | null) => {
    const el = shots[s.i];
    el.dataset.shown = "true";
    el.style.clipPath = shape ? `polygon(${shape.map(([x, y]) => `${(x - s.r.x).toFixed(1)}px ${(y - s.r.y).toFixed(1)}px`).join(",")})` : "";
  };

  const draw = (next: number) => {
    at = next;
    if (!slots.length) return;
    const last = slots.length - 1, moment = (at - FIRST) / each, k = clamp(Math.floor(moment), 0, last), p = moment - k, one = slots[k], two = k < last ? slots[k + 1] : one;
    // How far open: parting at the start of its part, coming in again at the end. The last one stays open.
    const close = k < last ? ease(CLEAR, SHUT, p) : 0;
    const upper = n === 1 ? 1 : ease(0, UPPER, p) * (1 - close), sides = n === 1 ? 1 : ease(UPPER * 0.7, SIDES, p) * (1 - close);
    const over = k < last ? ease(SHUT, 1, p) : 0, r: Box = { x: mix(one.r.x, two.r.x, over), y: mix(one.r.y, two.r.y, over), w: mix(one.r.w, two.r.w, over), h: mix(one.r.h, two.r.h, over) };
    // The opening it parts from is the one it was brought in through.
    const near = p < 0.5 ? slots[Math.max(0, k - 1)] : two, { inner, outer } = cut(r, m, shutOf(one.r, near.r), upper, sides), open = upper > 0.999 && sides > 0.999;
    const along = inner.map(([x, y]) => x * SWEEP[0] + y * SWEEP[1]), line = mix(Math.min(...along) - 2, Math.max(...along) + 2, over);

    for (const el of shots) if (el !== shots[one.i] && !(over > 0 && el === shots[two.i])) el.dataset.shown = "false";
    clip(one, open ? null : over > 0 ? side(inner, SWEEP, line, false) : inner);
    if (over > 0) clip(two, side(inner, SWEEP, line, true));

    pen.setTransform(dpr, 0, 0, dpr, -from[0] * dpr, -from[1] * dpr);
    pen.clearRect(from[0], from[1], canvas.width / dpr, canvas.height / dpr);
    facets(inner, outer, at * 1.7 - 2.2, Math.max(close * (1 - over * 0.6), k > 0 ? 1 - ease(0, UPPER, p) : 0) * 0.7);
    if (over > 0 && over < 1) {
      // The line of light between the one photograph and the next.
      pen.save(); path(pen, inner); pen.clip();
      const beam = pen.createLinearGradient(SWEEP[0] * (line - 15), SWEEP[1] * (line - 15), SWEEP[0] * (line + 15), SWEEP[1] * (line + 15));
      // The gradient's own line goes through the origin; it only has to be set across the sweep.
      beam.addColorStop(0, "rgba(190,214,255,0)"); beam.addColorStop(0.46, "rgba(214,230,255,0.6)"); beam.addColorStop(0.5, "rgba(255,252,238,1)"); beam.addColorStop(0.54, "rgba(214,230,255,0.6)"); beam.addColorStop(1, "rgba(190,214,255,0)");
      pen.fillStyle = beam; pen.fillRect(r.x - 40, r.y - 40, r.w + 80, r.h + 80);
      pen.restore();
    }
    gold(outer, r, 3, 0.1 + (Math.sin(at * 1.3) + 1) * 0.05);
    gold(inner, r, w >= 760 ? 4.6 : 3.6, 0.04 + (Math.sin(at * 1.9 + 1) + 1) * 0.08);

    // The last step's gold edge comes down from the top of the scene and closes round the window.
    const come = ease(-0.62, -0.06, at), end = ease(long - TAIL, long - 0.04, at), breadth = Math.max(...outer.map((o) => o[0])) - Math.min(...outer.map((o) => o[0]));
    const foot = Math.max(...outer.map((o) => o[1]));
    edge.style.transform = end > 0 ? `translate3d(0, ${mix(foot, h - 4, end).toFixed(1)}px, 0) scaleX(${mix(breadth / w, Math.min(0.34, 150 / w), end).toFixed(4)})` : `translate3d(0, ${mix(0, Math.min(...outer.map((o) => o[1])), come).toFixed(1)}px, 0) scaleX(${mix(1, breadth / w, come).toFixed(4)})`;
    count.style.opacity = `${1 - ease(0, 0.12, end)}`;
    edge.style.opacity = `${end > 0 ? ease(0, 0.2, end) : 1 - ease(-0.1, 0.02, at)}`;
    canvas.style.opacity = `${ease(-0.92, -0.5, at)}`;
    hall.style.transform = `scale(${mix(1.16, 1, clamp((at + 1) / (long + 1))).toFixed(4)})`;
    hall.style.opacity = `${1 - end * 0.75}`;
    const there = over > 0.5 ? two.i : one.i;
    if (there !== index) arrive((index = there));
  };

  const end = held(reel, stage, { lag: 110, measure: layout, draw });
  const clearAt = (i: number) => Math.max(0, FIRST + (Math.max(0, slots.findIndex((s) => s.i === i)) + 0.56) * each);

  return {
    go: (i) => cue(reel, stage, n === 1 ? 0 : clearAt(i)),
    clear: (i) => { const moment = (at - FIRST) / each, k = slots.findIndex((s) => s.i === i), p = moment - k; return n === 1 || (k >= 0 && p > SIDES - 0.08 && (p < CLEAR + 0.03 || k === slots.length - 1)); },
    ready: (i, img) => {
      if (over) return;
      const shape = img ? img.naturalWidth / img.naturalHeight : 0;
      if (img ? !gone.has(i) && Math.abs(shapes[i] - shape) < 0.001 : gone.has(i)) return;
      // Every one of them may be broken: the last is then kept, with its mark.
      if (img) { shapes[i] = shape; gone.delete(i); } else if (gone.size < n - 1) gone.add(i);
      layout();
      draw(at);
    },
    stop: () => {
      over = true;
      end();
      for (const c of crystals) c.onload = null;
      for (const el of [canvas, edge, hall, count, ...shots]) { el.removeAttribute("style"); delete el.dataset.shown; }
      reel.style.setProperty("--len", String(long));
    },
  };
}
