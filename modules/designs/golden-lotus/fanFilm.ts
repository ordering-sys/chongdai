import { clamp, cue, ease, held, mix } from "./film";
import { ART } from "./palette";

/** When the first photograph's part begins: before the scene stands still, so that it is there as the guest arrives. */
const FIRST = -0.35;
/** The open fan and the last photograph, held before the venue comes (in screens). */
const TAIL = 0.45;
/**
 * A photograph's moments, as shares of its own part. It rises along the arc and arrives (`HERE`),
 * comes level (`LEVEL`), stands quite still until `GOES`, and eases away to the left while the
 * next one sets off (`COMES`, before its own part begins, so that the middle is never empty).
 */
const COMES = -0.22, HERE = 0.2, LEVEL = 0.3, GOES = 0.8, GONE = 1.1;
/** The fan's ribs, and how far round its silk reaches along them. */
const RIBS = 17, SILK = [0.3, 0.85] as const;
/** Half of the spread, in degrees: folded, with the first photograph, and at the end, where the two outer ribs lie level. */
const FOLDED = 1.4, FIRST_SPREAD = 60, WHOLE = 90;

/** How long each photograph has, and all of them (in screens). Many of them go by faster. It depends only on how many there are, because the parts below must not move. */
export function plan(n: number) {
  const each = n > 12 ? Math.max(0.58, 9 / n) : n > 6 ? Math.max(0.74, 7.4 / n) : 1.2;
  return { each, long: n === 1 ? 0.35 : FIRST + (n - 1 + GOES) * each + TAIL };
}

export type FanFilm = {
  /** Takes the page to the moment a photograph stands still. */
  go: (index: number) => void;
  /** Whether a photograph is the one in the middle, and still. */
  clear: (index: number) => boolean;
  /** A photograph has come, or can't be shown (null). */
  ready: (index: number, img: HTMLImageElement | null) => void;
  stop: () => void;
};

const RAD = Math.PI / 180;

/**
 * The folding fan. It is one gold rib, the end of the line that led here, until its silk opens
 * behind the photographs. All ribs turn on one pivot; with each photograph the fan opens a little
 * further, and the light goes on to the next ribs. The prints are flat, rectangular and in front
 * of it: where a print is and how it leans are worked out apart, so it stands level while it is
 * looked at. Everything follows from one number, so on the way up it all folds back by the same way.
 */
export function fanFilm(reel: HTMLElement, stage: HTMLElement, n: number, arrive: (index: number) => void): FanFilm {
  const part = <T extends HTMLElement>(name: string) => stage.querySelector<T>(name)!;
  const canvas = part<HTMLCanvasElement>(".gl-fan-silk"), pen = canvas.getContext("2d")!, title = part(".gl-fan-title"), line = part(".gl-fan-line"), count = part(".gl-fan-count");
  const shots = [...stage.querySelectorAll<HTMLElement>(".gl-shot")], shadows = shots.map((s) => s.querySelector<HTMLElement>(".gl-shot-shadow")!), dims = shots.map((s) => s.querySelector<HTMLElement>(".gl-shot-dim")!);
  const shapes = Array.from({ length: n }, () => 0.8), gone = new Set<number>(), { each, long } = plan(n);
  let slots: number[] = [], w = 1, r = 1, px = 0, py = 0, top = 0, dpr = 1, reach = 1, small = 0.7, drop = 60, at = 0, index = -1, over = false, drawn = "", panel: HTMLCanvasElement | null = null;
  reel.style.setProperty("--len", long.toFixed(3));

  const art = [ART.rib, ART.pivot, ART.silk].map((src) => { const img = new Image(); img.decoding = "async"; img.onload = () => { if (!over) { weave(); draw(at); } }; img.src = src; return img; });
  const [rib, pivot, silk] = art, has = (img: HTMLImageElement) => img.complete && img.naturalWidth > 0;

  /** One panel of silk at its widest, drawn once: two folds, a woven edge, and light through the middle. Frames only turn it and make it narrower. */
  const weave = () => {
    const half = (WHOLE * RAD) / (RIBS - 1), a = r * SILK[0], b = r * SILK[1], c = document.createElement("canvas"), g = c.getContext("2d")!, wide = Math.tan(half) * b * 2 + 4;
    c.width = Math.ceil(wide * dpr); c.height = Math.ceil((b - a + 8) * dpr);
    g.scale(dpr, dpr); g.translate(wide / 2, b + 4);
    // The pivot is at 0, 0, below the picture.
    g.beginPath(); g.moveTo(-Math.sin(half) * a, -Math.cos(half) * a); g.lineTo(-Math.sin(half) * b, -Math.cos(half) * b); g.quadraticCurveTo(0, -b - r * 0.012, Math.sin(half) * b, -Math.cos(half) * b); g.lineTo(Math.sin(half) * a, -Math.cos(half) * a); g.closePath();
    g.save(); g.clip();
    g.fillStyle = "#f7edd4"; g.fillRect(-wide, -b * 2, wide * 2, b * 2);
    if (has(silk)) { const cloth = g.createPattern(silk, "repeat")!; cloth.setTransform(new DOMMatrix().scale(0.5)); g.fillStyle = cloth; g.fillRect(-wide, -b * 2, wide * 2, b * 2); }
    // Two folds: the left half is turned from the light, the right half to it.
    const fold = g.createLinearGradient(-wide / 2, 0, wide / 2, 0);
    for (const [stop, colour] of [[0, "rgb(120 92 36 / 34%)"], [0.3, "rgb(140 110 52 / 14%)"], [0.49, "rgb(150 120 60 / 22%)"], [0.51, "rgb(255 253 244 / 62%)"], [0.8, "rgb(255 252 240 / 16%)"], [1, "rgb(120 92 36 / 26%)"]] as const) fold.addColorStop(stop, colour);
    g.fillStyle = fold; g.fillRect(-wide, -b * 2, wide * 2, b * 2);
    const deep = g.createLinearGradient(0, -a, 0, -b);
    deep.addColorStop(0, "rgb(112 88 36 / 40%)"); deep.addColorStop(0.35, "rgb(168 138 74 / 10%)"); deep.addColorStop(0.8, "rgb(255 250 232 / 24%)"); deep.addColorStop(1, "rgb(214 196 122 / 30%)");
    g.fillStyle = deep; g.fillRect(-wide, -b * 2, wide * 2, b * 2);
    g.restore();
    for (const [at, width, colour] of [[0.992, 1.6, "#b08d3c"], [0.968, 0.8, "rgb(150 116 40 / 70%)"], [SILK[0] / SILK[1] + 0.012, 1.2, "#b08d3c"]] as const) {
      const y = b * at; g.lineWidth = width; g.strokeStyle = colour; g.beginPath(); g.moveTo(-Math.sin(half) * y, -Math.cos(half) * y); g.quadraticCurveTo(0, -y - (at > 0.9 ? r * 0.012 : 0), Math.sin(half) * y, -Math.cos(half) * y); g.stroke();
    }
    panel = c;
  };

  const layout = () => {
    const h = stage.offsetHeight, wide = stage.offsetWidth >= 760;
    w = stage.offsetWidth;
    top = title.offsetTop + title.offsetHeight + 4;
    px = w / 2; py = count.offsetTop + count.offsetHeight + clamp(h * 0.022, 14, 26);
    const next = Math.max(80, Math.min(py - top, wide ? w * 0.47 : 9999)), ratio = Math.min(window.devicePixelRatio || 1, wide ? 1.25 : 1.6);
    const again = Math.abs(next - r) > 0.5 || ratio !== dpr;
    r = next; dpr = ratio;
    const mat = wide ? 14 : 9, upper = top + r * 0.075, room = Math.max(90, count.offsetTop - upper - mat * 2 - 10), broad = wide ? Math.min(w * 0.4, 780) : w * 0.76;
    // On a wide screen the photographs before and after stand to both sides; on a phone they only look round the edge.
    small = wide ? 0.6 : 0.8; reach = wide ? Math.min(w * 0.37, broad * 0.5 + broad * small * 0.5 + 60) : w / 2 + broad * small * 0.5 - 20; drop = h * (wide ? 0.05 : 0.07);
    slots = shapes.flatMap((_, i) => (gone.has(i) ? [] : [i]));
    for (const i of slots) {
      const high = Math.min(room, broad / shapes[i]), s = shots[i].style;
      s.width = `${high * shapes[i] + mat * 2}px`; s.height = `${high + mat * 2}px`; s.left = `${px - (high * shapes[i]) / 2 - mat}px`; s.top = `${upper + (room - high) / 2}px`; s.setProperty("--mat", `${mat}px`);
    }
    line.style.height = `${py - r + 8}px`;
    const foot = py + r * 0.05;
    drawn = "";
    canvas.width = Math.round(w * dpr); canvas.height = Math.round((foot - top + 6) * dpr);
    canvas.style.width = `${w}px`; canvas.style.height = `${foot - top + 6}px`; canvas.style.top = `${top - 6}px`;
    if (again || !panel) weave();
  };

  /** The fan at one moment: how far it is open (degrees each way), and which way the light falls on it. */
  const fan = (spread: number, light: number) => {
    // It is still for most of the way: the same picture is not drawn again.
    const now = `${spread.toFixed(2)} ${light.toFixed(1)}`;
    if (now === drawn) return;
    drawn = now;
    pen.setTransform(1, 0, 0, 1, 0, 0);
    pen.clearRect(0, 0, canvas.width, canvas.height);
    pen.setTransform(dpr, 0, 0, dpr, px * dpr, (py - top + 6) * dpr);
    const gap = (spread * 2 * RAD) / (RIBS - 1), narrow = Math.tan(gap / 2) / Math.tan((WHOLE * RAD) / (RIBS - 1)), b = r * SILK[1];
    if (spread > 8) {
      // Its shadow on the wall behind, softer the further it is from the pivot.
      const shade = pen.createRadialGradient(0, r * 0.02, r * 0.1, 0, r * 0.02, r * 0.93);
      shade.addColorStop(0, "rgb(84 64 18 / 0%)"); shade.addColorStop(0.86, `rgb(84 64 18 / ${(clamp(spread / 60) * 20).toFixed(1)}%)`); shade.addColorStop(1, "rgb(84 64 18 / 0%)");
      pen.fillStyle = shade; pen.beginPath(); pen.moveTo(0, 0); pen.arc(0, r * 0.02, r * 0.93, -Math.PI / 2 - spread * RAD, -Math.PI / 2 + spread * RAD); pen.closePath(); pen.fill();
    }
    if (panel && narrow > 0.02) {
      const pw = panel.width / dpr, ph = panel.height / dpr;
      for (let i = 0; i < RIBS - 1; i++) { pen.save(); pen.rotate(-spread * RAD + gap * (i + 0.5)); pen.scale(narrow, 1); pen.drawImage(panel, -pw / 2, -b - 4, pw, ph); pen.restore(); }
    }
    if (has(rib)) for (let i = 0; i < RIBS; i++) {
      const angle = -spread + (2 * spread * i) / (RIBS - 1), guard = i === 0 || i === RIBS - 1 ? 1.35 : 1, rw = r * 0.0694 * guard;
      pen.save(); pen.rotate(angle * RAD); pen.drawImage(rib, -rw / 2, -r, rw, r);
      const lit = Math.max(0, 1 - Math.abs(angle - light) / 13);
      if (lit > 0.02) { pen.globalCompositeOperation = "lighter"; pen.globalAlpha = lit * 0.3; pen.drawImage(rib, -rw / 2, -r, rw, r); }
      pen.restore();
    }
    if (has(pivot)) { const s = r * 0.078; pen.drawImage(pivot, -s / 2, -s / 2, s, s); }
  };

  const draw = (next: number) => {
    at = next;
    if (!slots.length) return;
    const last = slots.length - 1, m = (at - FIRST) / each;
    // How far round the photographs have gone, handoff by handoff.
    let turned = 0;
    for (let k = 0; k < last; k++) turned += ease(k + GOES, k + 1 + HERE, m);
    const through = last ? turned / last : 1, open = ease(-0.84, -0.04, at), spread = mix(FOLDED, n === 1 ? WHOLE : mix(FIRST_SPREAD, WHOLE, through), open);
    fan(spread, mix(-0.75, 0.75, last ? through : 0.5) * spread);

    slots.forEach((i, k) => {
      const come = k === 0 ? ease(-0.92, -0.2, at) : ease(k + COMES, k + HERE, m), leave = k < last ? ease(k + GOES, k + GONE, m) : 0;
      // Beyond the neighbours nothing is shown: it waits on the right, and is put away on the left.
      const wait = k > 0 ? 1 - ease(k - 1 + COMES, k - 1 + HERE, m) : 0, away = k < last - 1 ? ease(k + 1 + GOES, k + 1 + GONE, m) : 0;
      const place = 1 - come - leave, side = Math.abs(place), el = shots[i], shown = (1 - wait) * (1 - away);
      const lean = (1 - come) * 13 - leave * 13 + (k ? 3 * (1 - ease(HERE * 0.9, LEVEL, m - k)) * come : 0);
      const extra = (wait - away) * reach * 0.4;
      el.style.transform = `translate3d(${(place * reach + extra).toFixed(1)}px, ${(side * side * drop + (k === 0 ? (1 - come) * drop : 0)).toFixed(1)}px, 0) rotate(${lean.toFixed(2)}deg) scale(${mix(1, small, side).toFixed(4)})`;
      el.style.opacity = `${shown}`;
      el.style.zIndex = `${10 - Math.round(side * 8)}`;
      el.dataset.shown = shown > 0.02 ? "true" : "false";
      dims[i].style.opacity = `${(side * 0.42).toFixed(3)}`;
      const lift = k ? 1 - ease(HERE, LEVEL, m - k) * (1 - leave) : 1 - come;
      shadows[i].style.transform = `translate3d(${(lift * 10).toFixed(1)}px, ${mix(7, 26, lift).toFixed(1)}px, 0) scale(${mix(0.99, 1.03, lift).toFixed(3)})`;
      shadows[i].style.opacity = `${mix(0.85, 0.5, lift).toFixed(3)}`;
    });
    // The line that led here ends in the folded fan, and goes as it opens.
    line.style.opacity = `${1 - ease(-0.7, -0.45, at)}`;
    title.style.opacity = `${ease(-0.5, -0.15, at)}`;
    count.style.opacity = `${ease(-0.4, -0.15, at)}`;
    const there = slots[clamp(Math.floor(m + 0.06), 0, last)];
    if (there !== index) arrive((index = there));
  };

  const end = held(reel, stage, { lag: 110, measure: layout, draw });
  const stillAt = (i: number) => Math.max(0, FIRST + (Math.max(0, slots.indexOf(i)) + 0.55) * each);

  return {
    go: (i) => cue(reel, stage, n === 1 ? 0 : stillAt(i)),
    clear: (i) => { const k = slots.indexOf(i), p = (at - FIRST) / each - k; return n === 1 || (k >= 0 && p > HERE && (p < GOES + 0.03 || k === slots.length - 1)); },
    ready: (i, img) => {
      if (over) return;
      const shape = img ? img.naturalWidth / img.naturalHeight : 0;
      if (img ? !gone.has(i) && Math.abs(shapes[i] - shape) < 0.001 : gone.has(i)) return;
      // Every one of them may be broken: the last is then kept, with its mark.
      if (img) { shapes[i] = shape; gone.delete(i); } else if (gone.size < n - 1) { gone.add(i); shots[i].dataset.shown = "false"; }
      layout();
      draw(at);
    },
    stop: () => {
      over = true;
      end();
      for (const c of art) c.onload = null;
      for (const el of [canvas, title, line, count, ...shots, ...shadows, ...dims]) { el.removeAttribute("style"); delete el.dataset.shown; }
      reel.style.setProperty("--len", String(long));
    },
  };
}
