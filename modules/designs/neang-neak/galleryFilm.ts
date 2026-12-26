import { clamp, cue, ease, held, mix } from "./film";

/** Narrower than this the photographs come up one at a time. */
const WIDE = 760;
/** When the first one sets off: before the scene stands still, so that it is on its way as the guest arrives. */
const FIRST = -0.44;

/** The moments of one photograph, as shares of its own part: its reflection gathers, it comes up, it stands clear, and it goes. */
const GATHERS = 0.15, UP = 0.55, GOES = 0.85;

/** Which photographs come up together, how long each turn is and how long all of them take (in screens of scroll). */
type Plan = { turns: number[][]; each: number; long: number };

/**
 * One turn for each photograph on a phone; on a wide screen two upright ones that follow each
 * other share a turn, and a broad one has it to itself. More than eight turns go by faster. How
 * long all of it takes depends only on how many there are, never on their shapes: those are
 * known late, and the parts below must not move under a guest who is on the way to them. A
 * photograph that can't be shown (shape 0) has no turn.
 */
export function plan(shapes: number[], wide: boolean): Plan {
  const turns: number[][] = [];
  shapes.forEach((shape, i) => {
    if (!shape) return;
    const last = turns.at(-1);
    if (wide && shape < 1 && last?.length === 1 && shapes[last[0]] < 1) last.push(i);
    else turns.push([i]);
  });
  const count = shapes.filter(Boolean).length, parts = wide ? Math.max(1, count * 0.75) : count;
  const all = parts * (parts > 8 ? Math.max(0.72, 9.4 / parts) : 1.16);
  return { turns, each: all / (turns.length || 1), long: Math.max(0.5, FIRST + all + 0.42) };
}

export type GalleryFilm = {
  /** Takes the page to the moment a photograph is clear. */
  go: (index: number) => void;
  /** How far a photograph is out of the water, 0 to 1. */
  risen: (index: number) => number;
  /** A photograph has come, or can't be shown (null): that one is left out. */
  ready: (index: number, img: HTMLImageElement | null) => void;
  stop: () => void;
};

type Slot = { el: HTMLElement; index: number; turn: number; x: number; y: number; w: number; h: number; copy: HTMLCanvasElement | null; seen: number; shown: number };

/** A leaf's side of the pool, how far out it floats, and where on its way in it starts. */
const LEAVES = [
  { side: -1, out: 0.36, from: 0.62 }, { side: 1, out: 0.4, from: 0.86 }, { side: 1, out: 0.3, from: 0.34 },
  { side: -1, out: 0.42, from: 0.16 }, { side: -1, out: 0.28, from: 0.02 }, { side: 1, out: 0.44, from: 0.56 },
];

/**
 * "The Rising Reflections": the gallery's film. The scene is held; what moves is one gold line,
 * the surface of the pool. It starts over a photograph's place, with the reflection gathering
 * under it, and goes down: the photograph comes out of the water, its own reflection always
 * hanging from the edge where the water cuts it. Then it stands clear; and then it goes up while
 * the water rises for the next one. Everything follows from where the page is, so it all sinks
 * back again on the way up. After the last one a pearl is left floating in two rings.
 */
export function galleryFilm(reel: HTMLElement, stage: HTMLElement, n: number, arrive: (index: number) => void): GalleryFilm {
  const part = <T extends HTMLElement>(name: string) => stage.querySelector<T>(name)!;
  const bank = part(".nn-bank"), water = part(".nn-pool-water"), line = part(".nn-water-line"), title = part(".nn-garden-title"), floating = part(".nn-floating"), rings = [...floating.querySelectorAll<HTMLElement>("i")], pearl = floating.querySelector("img")!;
  const canvas = part<HTMLCanvasElement>(".nn-reflections"), pen = canvas.getContext("2d")!, leaves = [...stage.querySelectorAll<HTMLElement>(".nn-leaves > img")];
  const pictures = new Map<number, HTMLImageElement>(), shapes = Array.from({ length: n }, () => 0.8), known = new Set<number>();
  let now = plan(shapes, stage.offsetWidth >= WIDE), slots: Slot[] = [], w = 1, h = 1, top = 0, rest = 0, dpr = 1, deep = 1, step = 72, at = 0, index = -1, over = false;

  // At once, long before the gallery is near: links to the parts below it count on it.
  const before = reel.style.getPropertyValue("--len");
  reel.style.setProperty("--len", now.long.toFixed(3));

  /** The photograph at the size it is seen, for its reflection: drawing the original in every frame would be slow. */
  const copyOf = (s: Slot) => {
    const img = pictures.get(s.index);
    if (!img) return null;
    const copy = document.createElement("canvas");
    copy.width = Math.max(1, Math.round(s.w * dpr)); copy.height = Math.max(1, Math.round(s.h * dpr));
    copy.getContext("2d")!.drawImage(img, 0, 0, copy.width, copy.height);
    return copy;
  };

  const layout = () => {
    w = stage.offsetWidth; h = stage.offsetHeight;
    const wide = w >= WIDE;
    step = parseFloat(getComputedStyle(part(".nn-count-photos")).bottom) || 72;
    dpr = Math.min(window.devicePixelRatio || 1, wide ? 1 : 1.5);
    now = plan(shapes, wide);
    reel.style.setProperty("--len", now.long.toFixed(3));
    top = title.offsetTop + title.offsetHeight + clamp(h * 0.014, 6, 16);
    // The water at rest: under the photograph, over room enough for its reflection.
    rest = h - step - clamp(h * 0.155, 60, 180);
    const room = rest - top - 6, old = new Map(slots.map((s) => [s.index, s]));
    slots = [];
    const each = [...stage.querySelectorAll<HTMLElement>(".nn-shot")];
    each.forEach((el) => { el.dataset.shown = "false"; });
    now.turns.forEach((turn, t) => {
      // Two stand at slightly different heights, so that the water lets go of them one after the other.
      const two = turn.length > 1, lower = two ? room * 0.055 : 0, gap = clamp(w * 0.045, 24, 84);
      const sum = turn.reduce((a, i) => a + shapes[i], 0), high = Math.min(room - lower, (w * (wide ? 0.88 : 0.9) - gap * (turn.length - 1)) / sum);
      let x = (w - sum * high - gap * (turn.length - 1)) / 2;
      turn.forEach((i, k) => {
        const el = each[i], s: Slot = { el, index: i, turn: t, x, y: rest - high - 6 - (two && k === 0 ? lower : 0), w: shapes[i] * high, h: high, copy: null, seen: old.get(i)?.seen ?? 0, shown: -1 };
        el.style.left = `${s.x}px`; el.style.top = `${s.y}px`; el.style.width = `${s.w}px`; el.style.height = `${s.h}px`;
        const was = old.get(i);
        s.copy = was?.copy && Math.abs(was.w - s.w) < 1 && Math.abs(was.h - s.h) < 1 ? was.copy : copyOf(s);
        slots.push(s);
        x += s.w + gap;
      });
    });
    places();
    deep = Math.round(h * 0.36);
    canvas.style.height = `${deep}px`;
    canvas.width = Math.round(w * dpr); canvas.height = Math.round(deep * dpr);
  };

  const startOf = (turn: number) => FIRST + turn * now.each;
  /** The moment a turn's photographs are clear, for links, the Tab key and the viewer. */
  const clearAt = (turn: number) => Math.max(0, startOf(turn) + now.each * 0.66);
  const riseOf = (turn: number, a: number) => { const p = (a - startOf(turn)) / now.each; return p < GOES ? ease(GATHERS, UP, p) : 1 - ease(GOES, 1, p); };

  /** Where links to each photograph go. */
  const places = () => now.turns.forEach((turn, t) => turn.forEach((i) => reel.querySelector<HTMLElement>(`#nn-photo-${i}`)?.style.setProperty("--at", clearAt(t).toFixed(3))));
  places();

  /** One photograph upside down under the water line, row by row: each a little to the side as the ripple has it, and fainter the deeper it lies. */
  const mirror = (s: Slot, edge: number, y: number, alpha: number) => {
    if (!s.copy || alpha < 0.01) return;
    // Whole rows of the screen's own dots: rows that lay half over each other would show as stripes.
    const squeeze = 0.66, dots = Math.max(2, Math.round(2 * dpr)), rows = dots / dpr, base = Math.round((Math.max(0, y - Math.min(y, edge)) * squeeze) * dpr), long = Math.min(deep, s.h * squeeze);
    // How far over the water its lowest visible row is.
    const gap = base / dpr, low = Math.min(y, edge);
    for (let k = 0; k * rows < long; k++) {
      const r = k * rows;
      const from = low - r / squeeze - s.y;
      const a = alpha * Math.pow(1 - r / long, 1.7) * (0.9 + 0.1 * Math.sin((r + gap) * 0.42 + at * 26));
      if (from <= 0 || r + gap > deep) break;
      const row = clamp(from / s.h) * s.copy.height, push = Math.sin((r + gap) * 0.115 - at * 17) * (1.2 + r * 0.045) + Math.sin((r + gap) * 0.31 + at * 11) * (0.5 + r * 0.012);
      pen.globalAlpha = a;
      pen.drawImage(s.copy, 0, Math.max(0, row - (rows / squeeze) * dpr), s.copy.width, Math.max(1, (rows / squeeze) * dpr), (s.x + push) * dpr, base + k * dots, s.w * dpr, dots);
    }
  };

  const draw = (next: number) => {
    at = next;
    const count = now.turns.length, turn = Math.min(count - 1, Math.max(0, Math.floor((at - FIRST) / now.each)));
    const p = (at - startOf(turn)) / now.each, last = turn === count - 1, high = Math.max(top - 8, 0);
    // The water: over the photograph's place, then down to its rest, then up again for the next one. After the last it stays half way.
    const goes = ease(GOES, last ? 1.12 : 1, p), y = p < GOES ? mix(high, rest, ease(0.1, UP, p)) : mix(rest, last ? mix(high, rest, 0.62) : high, goes);
    bank.style.transform = water.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0)`;
    line.style.transform = `translate3d(${(Math.sin(at * 6) * 26).toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
    canvas.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0)`;
    pen.setTransform(1, 0, 0, 1, 0, 0);
    pen.clearRect(0, 0, canvas.width, canvas.height);

    for (const s of slots) {
      const here = s.turn === turn && p > -0.2 && !!s.copy;
      if (here !== (s.shown === 1)) { s.shown = here ? 1 : 0; s.el.dataset.shown = here ? "true" : "false"; }
      if (!here) continue;
      // It goes up faster than the water comes, right out of the view.
      const off = -ease(GOES - 0.01, 1.02, p) * (s.y + s.h + 30);
      s.el.style.transform = `translate3d(0, ${off.toFixed(1)}px, 0)`;
      s.el.style.opacity = `${s.seen}`;
      const edge = s.y + s.h + off, lit = 0.62 * s.seen * (1 - ease(GOES + 0.02, 0.98, p));
      // First a faint reflection of the whole gathers under the line; it gives way to the true one as the photograph comes.
      mirror({ ...s, y: s.y - (rest - y) }, y, y, 0.34 * s.seen * ease(0, GATHERS, p) * (1 - ease(GATHERS, GATHERS + 0.12, p)));
      mirror(off ? { ...s, y: s.y + off } : s, edge, y, lit * ease(GATHERS, GATHERS + 0.12, p));
    }

    leaves.forEach((leaf, i) => {
      const l = LEAVES[i], t = (((l.from + at * 0.17) % 1) + 1) % 1, close = t * t, size = 0.16 + close * 1.05;
      leaf.style.opacity = `${ease(0, 0.16, t) * (1 - ease(0.88, 1, t))}`;
      leaf.style.transform = `translate3d(${(w / 2 + l.side * w * (l.out + close * 0.26)).toFixed(1)}px, ${(y + 8 + close * (h - y) * 0.98).toFixed(1)}px, 0) translate(-50%, -50%) scale(${(size * (l.side > 0 ? -1 : 1)).toFixed(4)}, ${size.toFixed(4)}) rotate(${(Math.sin(at * 2 + i) * 2.4).toFixed(2)}deg)`;
    });

    // What the last photograph leaves behind.
    const left = last ? ease(0.96, 1.24, p) : 0;
    floating.style.opacity = left > 0 ? "1" : "0";
    if (left > 0) {
      floating.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0)`;
      pearl.style.transform = `translate(-50%, ${mix(40, -72, left).toFixed(1)}%) scale(${mix(0.5, 1, left).toFixed(3)})`;
      pearl.style.opacity = `${clamp(left * 2)}`;
      // From both sides, until they lie round it.
      rings.forEach((ring, i) => { const come = ease(0.98 + i * 0.05, 1.3, p); ring.style.opacity = `${come * (i ? 0.65 : 1)}`; ring.style.transform = `translate(-50%, -50%) translateX(${((i ? 1 : -1) * (1 - come) * w * 0.4).toFixed(1)}px) scale(${mix(1.9, 1, come).toFixed(3)})`; });
    }

    const there = now.turns[turn]?.[0] ?? 0;
    if (there !== index) arrive((index = there));
  };

  const end = held(reel, stage, { lag: 110, measure: layout, draw });

  return {
    go: (i) => { const s = slots.find((x) => x.index === i); if (s) cue(reel, stage, clearAt(s.turn)); },
    risen: (i) => { const s = slots.find((x) => x.index === i); return s ? riseOf(s.turn, at) * (s.seen ? 1 : 0) : 0; },
    ready: (i, img) => {
      if (over) return;
      const shape = img ? img.naturalWidth / img.naturalHeight : 0, before = plan(shapes, w >= WIDE), same = shapes[i] === shape;
      if (img) pictures.set(i, img); else pictures.delete(i);
      if (same && known.has(i) && slots.find((s) => s.index === i)?.copy) return;
      const turn = slots.find((s) => s.index === index)?.turn ?? 0, into = (at - startOf(turn)) / now.each, inside = at > 0.02 && at < now.long;
      shapes[i] = shape;
      known.add(i);
      layout();
      // If that changed the order of things while the guest is in it, they stay with the photograph they are at.
      const after = slots.find((s) => s.index === index)?.turn ?? 0;
      if (inside && (after !== turn || before.turns.length !== now.turns.length)) cue(reel, stage, Math.max(0.01, startOf(after) + into * now.each));
      const s = slots.find((x) => x.index === i);
      if (s) {
        // One that comes late fades in where it should be by now.
        const born = performance.now(), late = riseOf(s.turn, at) > 0 && s.seen < 1;
        const fade = () => { const me = slots.find((x) => x.index === i); if (over || !me) return; me.seen = late ? clamp((performance.now() - born) / 450) : 1; draw(at); if (me.seen < 1) requestAnimationFrame(fade); };
        fade();
      } else draw(at);
    },
    stop: () => {
      over = true;
      end();
      for (const el of [bank, water, line, canvas, floating, pearl, ...rings, ...leaves, ...stage.querySelectorAll<HTMLElement>(".nn-shot")]) { el.removeAttribute("style"); delete el.dataset.shown; }
      reel.style.setProperty("--len", before);
    },
  };
}
