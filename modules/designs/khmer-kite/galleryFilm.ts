import { drawLine, drawTails, fitCanvas, through, type Point } from "./cotton";
import { clamp, cue, ease, held, mix } from "./film";
import { blow, forceAt, windNow } from "./wind";

/** From this width on, up to three prints are in view and the lines cross the window on a diagonal. */
const WIDE = 760;
/** How much of a print's own stretch it rests, whole and quite still. */
const REST = 0.54;
/** When the first one has come (a little before the scene stands still it is already on its way), and how long the whole train stays at the end, in screens. */
const FIRST = 0.3, TRAIN = 1.75;

/** A print's stretch of the page, in screens. More than eight go by faster. */
const eachOf = (n: number) => (n > 8 ? Math.max(0.62, 8.4 / n) : 1.04);
/** How long the scene is held: one screen or so for each print, then the train. It depends only on how many there are, so nothing below it ever moves. */
export const lengthOf = (n: number) => Number((FIRST + n * eachOf(n) + (n > 1 ? TRAIN : 0)).toFixed(3));

export type GalleryFilm = {
  /** Takes the page to the moment a photograph rests in front. */
  go: (index: number) => void;
  /** Whether it rests in front, or can be chosen from the train, just now. */
  clear: (index: number) => boolean;
  /** A photograph has come, or can't be shown (null): its paper stays white. */
  ready: (index: number, img: HTMLImageElement | null) => void;
  stop: () => void;
};

/** A place on the way: the middle of the bamboo spar a print hangs from, and how near it is (1: in front of the guest). */
type Place = { x: number; y: number; s: number };
type Print = { /** How much lower it hangs at rest, so that a broad one is in the middle of its room too. */ drop: number; el: HTMLElement; spar: HTMLElement; paper: HTMLElement; clips: HTMLElement[]; ratio: number; w: number; h: number; train: Place; shown: boolean };

/** A little different for each print, so that the sway never becomes a routine. */
const TILT = [3.4, -2.6, 3.9, -3.7, 2.3, -3.1, 3.6, -2.2];

/**
 * "The Paper Messengers": the gallery's film. The scene is held, and one number, how far the
 * guest has come, places every print on one way: from under the screen, to its rest in front,
 * and then up the lines, smaller with the distance, to where two kites stand. Each hangs from a
 * bamboo spar whose two ends are where the lines are drawn through, so print, spar and line can't
 * part. At the end they all move into one long curve, like a train of small kites. The way back
 * is the same way.
 */
export function galleryFilm(reel: HTMLElement, stage: HTMLElement, n: number, arrive: (index: number) => void): GalleryFilm {
  const canvas = stage.querySelector<HTMLCanvasElement>("canvas")!, pen = canvas.getContext("2d")!;
  const sky = stage.querySelector<HTMLElement>(".kk-air-sky")!, clouds = [...stage.querySelectorAll<HTMLElement>(".kk-air-cloud")], count = stage.querySelector<HTMLElement>(".kk-count-photos")!, title = stage.querySelector<HTMLElement>(".kk-air-title")!;
  const kites = [...stage.querySelectorAll<HTMLElement>(".kk-kite")];
  const prints: Print[] = [...stage.querySelectorAll<HTMLElement>(".kk-print")].map((el) => ({ el, spar: el.querySelector<HTMLElement>(".kk-spar")!, paper: el.querySelector<HTMLElement>(".kk-print-paper")!, clips: [...el.querySelectorAll<HTMLElement>(".kk-clip")], ratio: 0.8, w: 1, h: 1, drop: 0, train: { x: 0, y: 0, s: 1 }, shown: false }));
  const each = eachOf(n), end = FIRST + n * each, long = lengthOf(n), before = reel.style.getPropertyValue("--len");
  let w = 1, h = 1, dpr = 1, wide = false, margin = 12, half = 100, keys: Place[] = [], kiteAt: Point[] = [], kiteW = 40, at = 0, index = -1, over = false;
  reel.style.setProperty("--len", String(long));

  /** How far on the way each print is: print `i` is `way - i` places past its rest. Whole numbers are rests, and they last. */
  const wayAt = (a: number) => {
    const u = (a - FIRST) / each;
    if (u <= 0) return mix(-1, 0, ease(-0.75, -0.02, u));
    const i = Math.min(n - 1, Math.floor(u)), p = u - i;
    return i === n - 1 ? i : i + ease(REST, 1, p);
  };
  /** How far they have moved from the way into the train. */
  const trainAt = (a: number) => (n > 1 ? ease(end - each * (1 - REST), end + 0.55, a) : 0);
  const restAt = (i: number) => FIRST + i * each + each * REST * 0.45;
  prints.forEach((_, i) => reel.querySelector<HTMLElement>(`#kk-photo-${i}`)?.style.setProperty("--at", restAt(i).toFixed(3)));

  /** The way itself: a smooth curve through its key places. Sizes are joined as distances are, so far prints also move more slowly. */
  const placeAt = (u: number): Place => {
    const v = clamp(u + 2, 0, keys.length - 1.001), i = Math.floor(v), t = v - i, k = (j: number) => keys[clamp(j, 0, keys.length - 1)];
    const a = k(i - 1), b = k(i), c = k(i + 1), d = k(i + 2);
    const curve = (f: (p: Place) => number) => { const m1 = (f(c) - f(a)) / 2, m2 = (f(d) - f(b)) / 2, t2 = t * t, t3 = t2 * t; return (2 * t3 - 3 * t2 + 1) * f(b) + (t3 - 2 * t2 + t) * m1 + (3 * t2 - 2 * t3) * f(c) + (t3 - t2) * m2; };
    return { x: curve((p) => p.x), y: curve((p) => p.y), s: Math.exp(curve((p) => Math.log(p.s))) };
  };

  const layout = () => {
    w = stage.offsetWidth; h = stage.offsetHeight; wide = w >= WIDE;
    dpr = fitCanvas(canvas, w, h);
    const step = parseFloat(getComputedStyle(count).bottom) || 72, top = title.offsetTop + title.offsetHeight, side = h < 480 && wide;
    const low = h - step - count.offsetHeight - 6;
    const high = wide ? (side ? 26 : clamp(h * 0.13, 74, 130)) : top + clamp(h * 0.075, 34, 76), room = low - high - 12, broad = wide ? w * (side ? 0.4 : 0.46) : w * 0.82;
    margin = clamp(w * 0.02, 8, 16);
    for (const p of prints) {
      const inner = Math.min(room - margin * 2, (broad - margin * 2) / p.ratio);
      p.h = inner + margin * 2; p.drop = Math.max(0, (room - p.h) * 0.42); p.w = inner * p.ratio + margin * 2;
      p.el.style.setProperty("--w", `${p.w.toFixed(1)}px`); p.el.style.setProperty("--h", `${p.h.toFixed(1)}px`); p.el.style.setProperty("--m", `${margin}px`);
    }
    half = (wide ? Math.min(broad, room * 0.92) : broad) / 2 + 9;
    stage.style.setProperty("--spar", `${half * 2}px`);
    // The spar of the print in front: its own print hangs in the middle of the room under it.
    const y = high;
    keys = wide
      ? [{ x: w * 1.3, y: h * 1.9, s: 1.7 }, { x: w * 0.95, y: h * 0.9, s: 1.16 }, { x: w * 0.5, y, s: 1 }, { x: w * 0.185, y: h * 0.17, s: 0.36 }, { x: w * 0.098, y: h * 0.13, s: 0.13 }, { x: w * 0.074, y: h * 0.125, s: 0.055 }]
      : [{ x: w * 0.44, y: h * 2.1, s: 1.4 }, { x: w * 0.5, y: h - step - 34, s: 1.05 }, { x: w * 0.5, y, s: 1 }, { x: w * 0.76, y: Math.max(66, h * 0.1), s: 0.22 }, { x: w * 0.88, y: Math.max(52, h * 0.076), s: 0.085 }, { x: w * 0.9, y: Math.max(48, h * 0.07), s: 0.04 }];
    kiteW = wide ? clamp(w * 0.055, 60, 104) : 46;
    kiteAt = wide ? [{ x: w * 0.04, y: h * 0.085 }, { x: w * 0.088, y: h * 0.05 }] : [{ x: w * 0.8, y: Math.max(26, h * 0.036) }, { x: w * 0.94, y: Math.max(20, h * 0.03) }];
    kites.forEach((k) => { k.style.width = `${kiteW}px`; });
    // The train: one gentle curve down across the window, or on a phone one that swings from side to side.
    prints.forEach((p, i) => {
      if (wide) {
        const t = n === 1 ? 0.5 : i / (n - 1), box = Math.min((w * 0.86) / n - 14, h * 0.4), size = Math.min(box, h * 0.42 * (p.w / p.h)) / p.w;
        p.train = { x: mix(w * 0.045, w * 0.955, (i + 0.5) / n), y: (side ? h * 0.12 : h * 0.24) + Math.sin(t * Math.PI * 0.62) * h * (side ? 0.12 : 0.16) + t * h * 0.05, s: Math.min(size, side ? (h * 0.52) / p.h : 1) };
      } else {
        const per = n <= 6 ? 2 : 3, rows = Math.ceil(n / per), first = top + 26, pitch = (low - first) / rows, row = Math.floor(i / per), col = i % per, turn = row % 2 ? col : per - 1 - col, last = n % per === 1 && i === n - 1;
        const size = Math.max(100 / p.w, Math.min((pitch - 30) / p.h, (w / per - 22) / p.w));
        p.train = { x: last ? w / 2 : (w * (turn + 0.5)) / per, y: first + row * pitch + (col ? 11 : 0), s: size };
      }
    });
  };

  const draw = (next: number) => {
    at = next;
    if (over) return;
    const { t: wind } = windNow(), force = forceAt(wind), way = wayAt(at), train = trainAt(at);
    sky.style.transform = `translate3d(0, ${(-h * 0.3 * clamp(at / long)).toFixed(1)}px, 0)`;
    clouds.forEach((c, i) => { c.style.transform = `translate3d(0, ${((i ? 0.75 : 0.35) * -h * (at / long)).toFixed(1)}px, 0)`; });
    const ends: [Point, Point][] = [];
    prints.forEach((p, i) => {
      const u = way - i, here = placeAt(u), on = train;
      // In flight it swings, at rest it doesn't; on the way there it never tilts by more than 4 degrees.
      const fly = u > -1 && u < 1 ? Math.sin(Math.PI * Math.abs(u)) : 0, loose = u >= 1 ? 1 : fly;
      const tilt = (TILT[i % TILT.length] * fly * Math.sin(u * 3.6 + i) + Math.sin(wind * 1.1 + i * 1.7) * 0.9 * force * loose) * (1 - on) + Math.sin(wind * 0.8 - i * 0.7) * 0.8 * force * on;
      const x = mix(here.x, p.train.x, on), y = mix(here.y + p.drop * (1 - ease(0, 1, Math.abs(u))), p.train.y, on) + Math.sin(wind * 0.8 - i * 0.7) * 1.6 * on, s = Math.exp(mix(Math.log(here.s), Math.log(p.train.s), on));
      const visible = y < h + 20 && s > 0.045;
      if (visible !== p.shown) { p.shown = visible; p.el.dataset.shown = visible ? "true" : "false"; }
      p.el.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0) rotate(${tilt.toFixed(3)}deg) scale(${s.toFixed(4)})`;
      p.el.style.zIndex = `${on > 0.5 ? 20 : 100 - Math.round(Math.abs(u) * 10)}`;
      p.spar.style.opacity = `${1 - ease(0.1, 0.6, on)}`;
      p.el.style.setProperty("--thick", (1 / Math.max(0.14, s)).toFixed(3));
      p.el.style.setProperty("--pair", (1 - on).toFixed(3));
      // The spar's two ends. In the train the lines run close together, over the middle of each print.
      const r = (tilt * Math.PI) / 180, reach = half * s * (1 - on), c = Math.cos(r) * reach, d = Math.sin(r) * reach, apart = on * 2.5;
      ends.push([{ x: x - c, y: y - d - apart }, { x: x + c, y: y + d + apart }]);
    });

    kites.forEach((k, i) => {
      const x = kiteAt[i].x + Math.sin(wind * 0.6 + i * 2) * 2 * force, y = kiteAt[i].y + Math.sin(wind * 1.2 + i) * 1.4 * force;
      k.style.transform = `translate3d(${(x - kiteW / 2).toFixed(2)}px, ${y.toFixed(2)}px, 0) rotate(${(i ? 5 : 8) + Math.sin(wind * 0.8 + i)}deg)`;
    });

    pen.setTransform(dpr, 0, 0, dpr, 0, 0);
    pen.clearRect(0, 0, w, h);
    const kiteH = kiteW * 1.267;
    kiteAt.forEach((k, i) => drawTails(pen, () => ({ x: k.x - kiteH * 0.06, y: k.y + kiteH * 0.88 }), { long: kiteH * (wide ? 1.9 : 1.5), apart: kiteW * 0.04, broad: kiteW * 0.06, lean: 0.3, t: wind + i * 2, force }));
    for (const side of [0, 1] as const) {
      const seen = ends.map((e) => e[side]);
      // Prints that are still far below hang on the lines where nobody sees them.
      const through_ = seen.filter((_, i) => way - i > -1.6 || train > 0), first = kiteAt[side];
      const below = placeAt(-2), last = through_[through_.length - 1], tailEnd = { x: mix(below.x + (side ? 1 : -1) * half * below.s, wide ? w * 1.06 : w * 0.5 + (side ? 8 : -8), train), y: mix(below.y, wide ? h * 0.62 : h * 1.2, train) };
      const line = through([{ x: first.x, y: first.y + kiteH * 0.42 }, ...through_, ...(last && last.y > h * 1.6 ? [] : [tailEnd])], 14);
      drawLine(pen, line, wide ? 1.9 : 1.6);
    }

    const front = clamp(Math.round(way), 0, n - 1);
    title.style.opacity = `${ease(-0.16, 0.08, at)}`;
    count.style.opacity = `${1 - ease(0.35, 0.8, train)}`;
    if (front !== index) arrive((index = front));
  };

  const stops = [held(reel, stage, { lag: 110, measure: layout, draw }), blow(stage, () => draw(at))];

  return {
    go: (i) => cue(reel, stage, restAt(i)),
    clear: (i) => trainAt(at) > 0.9 || Math.abs(wayAt(at) - i) < 0.02,
    ready: (i, img) => {
      const p = prints[i];
      if (over || !p) return;
      p.el.dataset.came = img ? "true" : "never";
      const ratio = img ? clamp(img.naturalWidth / img.naturalHeight, 0.4, 2.6) : p.ratio;
      if (Math.abs(ratio - p.ratio) < 0.002) return;
      p.ratio = ratio;
      layout();
      draw(at);
    },
    stop: () => {
      over = true;
      for (const end of stops) end();
      for (const el of [sky, canvas, title, count, ...clouds, ...kites, ...prints.flatMap((p) => [p.el, p.spar])]) { el.removeAttribute("style"); delete el.dataset.shown; }
      stage.style.removeProperty("--spar");
      if (before) reel.style.setProperty("--len", before);
    },
  };
}
