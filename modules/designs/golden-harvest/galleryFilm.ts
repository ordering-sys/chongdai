import { animate } from "motion/react";
import { clamp, cue, ease, held, mix } from "./film";
import { stripsPicture, weave, type Hole, type Mat } from "./mat";

/** Narrower than this the photographs are shown one at a time, and all of them on one last mat. */
const WIDE = 760;
/** How many hang side by side on a wide screen. */
const ABREAST = 3;

/** One photograph's part in the scene: which picture it belongs to, and when its mat opens and closes (in screens of scroll). */
type Part = { page: number; opens: [number, number]; shuts: [number, number] | null };
type Plan = { parts: Part[]; all: Part | null; long: number; pages: number };

/**
 * When each mat opens. The first one opens as the scene comes up, so that it is clear when the
 * page arrives there. On a phone each photograph has one screen of scrolling, and is clear for
 * more than half of it; after the last comes the mat with all of them. On a wide screen up to
 * three open from left to right, and shut together before the next three come.
 */
export function plan(n: number, wide: boolean): Plan {
  if (!wide) {
    const parts = Array.from({ length: n }, (_, i): Part => ({ page: i, opens: i ? [i + 0.02, i + 0.23] : [-0.34, -0.04], shuts: n > 1 ? [i + 0.79, i + 1] : null }));
    return { parts, all: n > 1 ? { page: n, opens: [n + 0.02, n + 0.42], shuts: null } : null, long: n > 1 ? n + 0.95 : 0.7, pages: n > 1 ? n + 1 : 1 };
  }
  const pages = Math.ceil(n / ABREAST), parts: Part[] = [];
  let from = 0;
  for (let page = 0; page < pages; page++) {
    // Four are two and two, rather than three and one.
    const count = n === 4 ? 2 : Math.min(ABREAST, n - page * ABREAST), start = page ? from + 0.02 : -0.46;
    const clear = start + (count - 1) * 0.17 + 0.28, shuts: [number, number] | null = page < pages - 1 ? [Math.max(clear, 0) + 0.85, Math.max(clear, 0) + 1.12] : null;
    for (let i = 0; i < count; i++) parts.push({ page, opens: [start + i * 0.17, start + i * 0.17 + 0.28], shuts });
    from = shuts ? shuts[1] + 0.4 : Math.max(clear, 0) + 0.9;
  }
  return { parts, all: null, long: from, pages };
}
const openAt = (p: Part, at: number) => clamp((at - p.opens[0]) / (p.opens[1] - p.opens[0])) * (p.shuts ? 1 - clamp((at - p.shuts[0]) / (p.shuts[1] - p.shuts[0])) : 1);
/** The moment a photograph is clear, for links, the Tab key and the viewer. */
const clearAt = (p: Part) => Math.max(0, p.opens[1] + 0.12);

export type GalleryFilm = {
  /** Takes the page to the moment a photograph is clear (or the mat of all of them, at `all`). */
  go: (index: number | "all") => void;
  /** How open a photograph's mat is, 0 to 1. */
  openness: (index: number | "all") => number;
  /** A photograph has come (its shape, width by height), or can't be shown (null): that one stays a plain mat. */
  ready: (index: number, shape: number | null) => void;
  stop: () => void;
};

/**
 * "The Unweaving Mat": the gallery's film. The scene is held while the mats open and shut over
 * the photographs, in the order `plan` gives; a photograph itself never moves on a phone, and is
 * only exchanged while its mat is whole. Everything follows from where the page is, so it weaves
 * itself up again on the way back. `arrive` hears which photograph is there now.
 */
export function galleryFilm(reel: HTMLElement, stage: HTMLElement, n: number, arrive: (index: number) => void): GalleryFilm {
  type Sheet = { el: HTMLElement; canvas: HTMLCanvasElement; mat: Mat | null; buttons: HTMLElement[]; part: Part; index: number; from: number };
  const field = stage.querySelector<HTMLElement>(".gh-room-field")!, place = stage.querySelector<HTMLElement>(".gh-mats")!;
  const shapes = new Map<number, number>();
  /** Which photographs have come (or never will: false), and for which pictures nobody waits any longer (a timer, then 0). */
  const came = new Map<number, boolean>(), late = new Map<number, number>(), paces: { stop: () => void }[] = [];
  let now: Plan = plan(n, false), sheets: Sheet[] = [], wide = false, across = 0, at = 0, index = -1, over = false;

  /** The picture of the strips, once it is there. */
  let strips: HTMLImageElement | null = null;

  const sheet = (el: HTMLElement, part: Part, i: number): Sheet => {
    const was = sheets.find((s) => s.el === el);
    const canvas = el.querySelector("canvas")!;
    return { el, canvas, mat: was?.mat ?? (strips && weave(canvas, strips, (i + 4) % 4)), buttons: [...el.querySelectorAll<HTMLElement>("button")], part, index: i, from: was?.from ?? 0 };
  };
  const put = (el: HTMLElement, b: Hole) => { el.style.left = `${b.x}px`; el.style.top = `${b.y}px`; el.style.width = `${b.w}px`; el.style.height = `${b.h}px`; };

  /** Hangs the mats, and tells each what it lies over. */
  const layout = () => {
    const w = place.offsetWidth, h = place.offsetHeight;
    across = stage.offsetWidth;
    wide = stage.offsetWidth >= WIDE;
    stage.dataset.abreast = wide ? "" : "one";
    now = plan(n, wide);
    reel.style.setProperty("--len", now.long.toFixed(3));
    now.parts.forEach((p, i) => reel.querySelector<HTMLElement>(`#gh-photo-${i}`)?.style.setProperty("--at", clearAt(p).toFixed(3)));
    const each = [...place.querySelectorAll<HTMLElement>(".gh-mat[data-i]")], all = place.querySelector<HTMLElement>(".gh-mat-all");
    sheets = each.map((el, i) => sheet(el, now.parts[i], i));
    if (all && now.all) sheets.push(sheet(all, now.all, -1));
    const cell = wide ? clamp(h / 27, 18, 25) : clamp(w / 21, 14, 19), edge = cell * 2;
    for (let page = 0; page < now.pages; page++) {
      const here = sheets.filter((s) => s.part.page === page);
      if (!wide) {
        for (const s of here) {
          const box = { x: 0, y: 0, w, h }, holes: Hole[] = [];
          put(s.el, box);
          if (s.index >= 0) {
            // Whole, in its own shape, in the middle of a mat that is always the same size.
            const ratio = shapes.get(s.index) || 0.8, pw = Math.min(w - edge * 2, (h - edge * 2) * ratio), ph = pw / ratio;
            holes.push({ x: (w - pw) / 2, y: (h - ph) / 2, w: pw, h: ph });
          } else {
            const cols = n > 6 ? 3 : n > 2 ? 2 : 1, rows = Math.ceil(n / cols), pw = (w - edge * 2 - cell * 2 * (cols - 1)) / cols, ph = (h - edge * 2 - cell * 2 * (rows - 1)) / rows;
            for (let i = 0; i < n; i++) { const last = i >= (rows - 1) * cols ? n - (rows - 1) * cols : cols; holes.push({ x: (w - last * pw - (last - 1) * cell * 2) / 2 + (i % cols) * (pw + cell * 2), y: edge + Math.floor(i / cols) * (ph + cell * 2), w: pw, h: ph }); }
          }
          holes.forEach((o, i) => s.buttons[i] && put(s.buttons[i], o));
          s.mat?.size(w, h, cell, holes);
        }
        continue;
      }
      const ratios = here.map((s) => shapes.get(s.index) || 0.8), sum = ratios.reduce((a, b) => a + b, 0), gap = clamp(w * 0.03, 22, 60);
      const high = Math.min(h - edge * 2, (w - gap * (here.length - 1) - edge * 2 * here.length) / sum), long = sum * high + edge * 2 * here.length + gap * (here.length - 1);
      let x = (w - long) / 2;
      here.forEach((s, i) => {
        const bw = ratios[i] * high + edge * 2, bh = high + edge * 2, hole = { x: edge, y: edge, w: ratios[i] * high, h: high };
        put(s.el, { x, y: (h - bh) / 2, w: bw, h: bh });
        put(s.buttons[0], hole);
        s.mat?.size(bw, bh, cell, [hole]);
        x += bw + gap;
      });
    }
  };

  const draw = (next: number) => {
    at = next;
    let page = 0;
    for (const p of now.parts) if (at >= p.opens[0] - (wide ? 0.42 : 0.02) && p.page > page) page = p.page;
    if (now.all && at >= now.all.opens[0] - 0.02) page = now.all.page;
    field.style.transform = `translate3d(0, ${mix(18, -18, clamp((at + 1) / (now.long + 1)))}px, 0)`;
    for (const s of sheets) {
      const p = s.part, first = p.page === 0 ? 0 : p.opens[0] - 0.42;
      // On a wide screen the next mats come along the same beam while all of them are whole.
      const come = !wide || p.page === 0 ? 1 : ease(first, first + 0.42, at), leave = wide && p.shuts ? ease(p.shuts[1], p.shuts[1] + 0.42, at) : 0;
      const shown = wide ? come > 0 && leave < 1 : p.page === page;
      s.el.dataset.shown = shown ? "true" : "false";
      if (wide) s.el.style.transform = `translate3d(${((1 - come) - leave) * across}px, 0, 0)`;
      else s.el.style.transform = "";
      if (shown) s.mat?.draw(Math.min(openAt(p, at), s.index < 0 ? 1 : s.from));
    }
    const there = Math.min(n - 1, Math.max(0, now.parts.findLastIndex((p) => at >= p.opens[0] - 0.01)));
    if (there !== index) arrive((index = there));
  };

  stripsPicture().then((picture) => {
    if (!picture || over) return;
    strips = picture;
    layout();
    draw(at);
    stage.dataset.woven = "";
  });
  const end = held(reel, stage, { lag: 110, measure: layout, draw });

  /** Lets the photographs of one picture be seen, as far as they have come. One that comes late opens by itself, up to where the page is. */
  const show = (page: number) => {
    window.clearTimeout(late.get(page));
    late.set(page, 0);
    layout();
    for (const { index: i, part: p } of [...sheets]) {
      if (i < 0 || p.page !== page || !came.get(i) || sheets[i].from) continue;
      if (openAt(p, at) === 0) { sheets[i].from = 1; continue; }
      paces.push(animate(0, 1, { duration: 0.8, ease: "easeInOut", onUpdate: (v) => { if (over || !sheets[i]) return; sheets[i].from = Math.max(v, 0.001); draw(at); } }));
    }
    draw(at);
  };

  const part = (i: number | "all") => (i === "all" ? now.all : now.parts[i]);
  return {
    go: (i) => { const p = part(i); if (p) cue(reel, stage, clearAt(p)); },
    openness: (i) => { const p = part(i); return p ? Math.min(openAt(p, at), i === "all" ? 1 : sheets[i]?.from ?? 1) : 0; },
    ready: (i, shape) => {
      const page = now.parts[i]?.page, known = shapes.get(i) === shape;
      if (known && sheets[i]?.from) return;
      came.set(i, shape !== null);
      if (shape) shapes.set(i, shape); else if (sheets[i]) sheets[i].from = 0;
      const beside = sheets.filter((s) => s.index >= 0 && s.part.page === page);
      // Side by side they share one height: they wait for each other's shape, but not for ever.
      const all = beside.every((s) => came.has(s.index));
      if (!all && !late.has(page)) { late.set(page, window.setTimeout(() => show(page), 2500)); return; }
      if (all || !late.get(page)) show(page);
    },
    stop: () => {
      over = true;
      end();
      for (const p of paces) p.stop();
      for (const t of late.values()) window.clearTimeout(t);
      for (const s of sheets) { s.el.removeAttribute("style"); delete s.el.dataset.shown; for (const b of s.buttons) b.removeAttribute("style"); }
      field.removeAttribute("style");
      reel.style.removeProperty("--len");
      delete stage.dataset.abreast; delete stage.dataset.woven;
    },
  };
}
