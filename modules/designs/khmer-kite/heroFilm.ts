import { SKIP_OPENING_EVENT } from "@/modules/guest/lib/skip-opening";
import { along, cubic, drawLine, drawTails, fitCanvas, sampled, type Point } from "./cotton";
import { clamp, ease, held, mix } from "./film";
import { TOTAL } from "./opening";
import { blow, forceAt, windNow } from "./wind";

/** When the cloud has closed over the whole screen, in screens of scroll. The letter comes up through its white (`--len` of `.kk-first` in scene.css). */
const WHITE = 0.84;
/** How long the fresh wind blows when the guest is back at the top, in seconds. */
const FRESH = 1.1;

export type HeroFilm = { /** The guest has tapped: the wind arrives. */ open: () => void; stop: () => void };

type Pose = { x: number; y: number; r: number; s: number };
type KiteOf = { el: HTMLElement; bow: HTMLElement; box: { x: number; y: number; w: number; h: number }; wait: Pose; lean: number; /** -1: its place is on the left, and its line goes down to the right. */ side: number; from: number; to: number; deep: number };

const DEG = Math.PI / 180;
/** Settles like something light on a line: a little past its place, and back. */
const land = (t: number) => { const u = clamp(t); return 1 - (1 - u) ** 3 * (1 - 1.1 * u); };

/**
 * The high sky. Three things move it, and each only adds to the one before: the settled picture
 * of the CSS, the opening (once, on a clock), and the scroll, which takes the camera down along
 * the lines: kites and portrait stay up and grow smaller, clouds come past on both sides, and
 * the last one closes over the screen. The wind sways it all a little around its place. Both
 * lines go from a kite's own bridle, behind the portrait, across each other once, and out at the
 * side; they and the tails are drawn from where the kites really are.
 */
export function heroFilm(reel: HTMLElement, stage: HTMLElement, { still, waiting }: { still: boolean; waiting: boolean }): HeroFilm {
  const part = <T extends HTMLElement = HTMLElement>(name: string) => stage.querySelector<T>(name)!;
  const canvas = part<HTMLCanvasElement>(".kk-lines"), pen = canvas.getContext("2d");
  const sky = part(".kk-sky"), frame = part(".kk-frame"), spray = part(".kk-spray"), words = part(".kk-words"), white = part(".kk-white");
  const cloud = (name: string) => part(`[data-cloud="${name}"]`);
  const far = cloud("far"), low = cloud("low"), left = cloud("left"), right = cloud("right");
  const kites: KiteOf[] = (["red", "white"] as const).map((name, i) => {
    const el = part(`[data-kite="${name}"]`);
    return { el, bow: el.querySelector<HTMLElement>(".kk-bow")!, box: { x: 0, y: 0, w: 1, h: 1 }, wait: { x: 0, y: 0, r: 0, s: 1 }, lean: 0, side: i ? 1 : -1, from: i ? 0.3 : 0.62, to: i ? 2.95 : 3.2, deep: i ? -0.1 : 0.22 };
  });
  let w = 1, h = 1, dpr = 1, foot = 1, cross = 1, middle = 0, frameBox = { w: 1, h: 1 }, skyWait = 0, at = 0, tails = 1, bank = 1;
  /** Seconds since the tap. Before it: null. `hurry`: when the guest wished to skip the rest. */
  let born: number | null = null, hurry: { since: number; from: number } | null = null, settled = !waiting;
  let fresh = -1, armed = false, over = false;

  const clock = () => {
    if (settled) return TOTAL;
    if (born === null) return 0;
    const now = performance.now();
    const t = hurry ? hurry.from + (TOTAL - hurry.from) * clamp((now - hurry.since) / 320) : (now - born) / 1000;
    if (t >= TOTAL) settled = true;
    return Math.min(TOTAL, t);
  };

  /** Where a kite is at a moment of the opening: along its own curve, at its own depth. */
  const flown = (k: KiteOf, t: number): Pose => {
    if (t >= TOTAL) return { x: 0, y: 0, r: k.lean, s: 1 };
    const u = ease(k.from, k.to, t), a = { x: k.wait.x, y: k.wait.y }, b = { x: k.wait.x * (k.side > 0 ? 0.96 : 0.3), y: k.wait.y * (k.side > 0 ? 0.22 : 0.62) };
    const place = (v: number) => along(along(a, b, v), along(b, { x: 0, y: 0 }, v), v), p = place(u), next = place(Math.min(1, u + 0.02));
    // Nose into the wind: it leans the way it is carried, and comes upright as it arrives.
    const drift = ((next.x - place(Math.max(0, u - 0.02)).x) / w) * 420, live = Math.sin(Math.PI * clamp(u));
    const tremble = Math.sin(t * 34 + k.side) * 1.3 * ease(0, 0.12, t) * (1 - ease(0.35, 0.8, t));
    return { x: p.x, y: p.y - live * h * 0.03, r: mix(k.wait.r, k.lean, u) + clamp(drift, -15, 15) * live + tremble, s: mix(k.wait.s, 1, u) * (1 + k.deep * live) };
  };
  /** The fresh wind: a little dip, a climb higher than before, and home. */
  const freshAt = (f: number) => (f < 0 || f >= FRESH ? 0 : f < 0.3 ? Math.sin((f / 0.3) * Math.PI) * 0.016 : -Math.sin(((f - 0.3) / (FRESH - 0.3)) * Math.PI) * 0.034);
  const freshFor = () => (fresh < 0 ? -1 : (performance.now() - fresh) / 1000);

  /** How far the camera has gone down by now, for something this far away (1: the kites). */
  const camera = () => ease(-0.12, WHITE + 0.12, at) - ease(-0.12, WHITE + 0.12, 0);

  const poseOf = (k: KiteOf, t: number, wind: number, f: number): Pose => {
    const p = flown(k, t), calm = still ? 0 : ease(k.to - 0.6, k.to + 0.4, t), force = forceAt(wind), down = camera();
    const x = Math.sin(wind * 0.62 + k.side) * 4.5 * calm * force, y = Math.sin(wind * 1.24 + k.side * 2) * 3 * calm * force + freshAt(f - (k.side > 0 ? 0 : 0.07)) * h;
    return { x: p.x + x - k.side * down * w * 0.05, y: p.y + y - down * h * 0.72, r: p.r + Math.sin(wind * 0.8 + k.side) * 1.2 * calm + (f > 0 ? freshAt(f) * 90 * k.side : 0), s: p.s * mix(1, 0.6, down) };
  };
  /** A place on a kite, in shares of its own box, as a place on the stage. */
  const on = (k: KiteOf, p: Pose, px: number, py: number): Point => {
    const dx = (px - 0.5) * k.box.w * p.s, dy = (py - 0.4) * k.box.h * p.s, c = Math.cos(p.r * DEG), s = Math.sin(p.r * DEG);
    return { x: k.box.x + k.box.w / 2 + p.x + dx * c - dy * s, y: k.box.y + k.box.h * 0.4 + p.y + dx * s + dy * c };
  };

  /** One line, from the bridle to where it leaves the scene: straight under its pull near the kite, with its sag lower down. */
  const lineOf = (k: KiteOf, p: Pose, t: number, wind: number, f: number): Point[] => {
    const a = on(k, p, 0.5, 0.43), home = on(k, { x: 0, y: 0, r: k.lean, s: 1 }, 0.5, 0.43);
    const go = still ? 1 : ease(1.1, k.to + 0.1, t), tight = still ? 0 : 0.018 * (forceAt(wind) - 0.6) + (f > 0 && f < FRESH ? Math.sin((f / FRESH) * Math.PI) * 0.09 : 0);
    // At rest both cross under the middle of the frame, at `cross`, just under the frame.
    const end = { x: k.side > 0 ? -0.03 * w : 1.03 * w, y: 0 }, dx = end.x - home.x, line = (dy: number, tt: number) => cubic(home, { x: home.x + dx * 0.05, y: home.y + dy * 0.86 }, { x: end.x - dx * 0.5, y: home.y + dy }, { x: end.x, y: home.y + dy }, tt);
    let lo = 0, hi = 1;
    for (let i = 0; i < 18; i++) { const m = (lo + hi) / 2; if ((line(1, m).x - middle) * Math.sign(dx) < 0) lo = m; else hi = m; }
    const share = line(1, lo).y - home.y, dy = (cross - home.y) / share;
    const down = camera(), start = { x: middle + k.side * -0.36 * w, y: h * 1.3 };
    const e = { x: mix(start.x, end.x, go), y: mix(start.y, home.y + dy, go) + down * h * 0.5 }, ax = e.x - a.x, ay = e.y - a.y;
    const b = { x: a.x + ax * mix(0.2, 0.05, go), y: a.y + ay * mix(0.5, 0.86 - tight, go) }, c = { x: e.x - ax * mix(0.1, 0.5, go), y: a.y + ay * mix(0.9, 1 - tight * 0.8, go) };
    // Where they first touch, one small shiver runs out along both.
    const q = still ? 0 : ease(2.95, 3.1, t) * (1 - ease(3.2, 4.1, t));
    return sampled(56, (u) => { const o = cubic(a, b, c, e, u); if (q > 0.01) o.y += Math.sin(u * 42 - t * 30) * 3.4 * q * Math.sin(Math.PI * u); return o; });
  };

  const move = (el: HTMLElement, x: number, y: number, more = "") => { el.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0)${more}`; };

  const draw = () => {
    if (over) return;
    const t = clock(), wind = windNow().t, f = freshFor(), down = camera();
    if (f >= FRESH) fresh = -1;
    const gone = at > WHITE + 0.12, waits = born === null && !settled;
    for (const el of [sky, far, low, frame, words, left, right, ...kites.map((k) => k.el)]) el.style.visibility = gone ? "hidden" : "";
    canvas.style.visibility = gone ? "hidden" : "";
    white.style.visibility = at > 0.02 ? "visible" : "hidden";

    if (!gone && !waits) {
      // As the guest climbs with the kites, the sky grows deeper; on the way down it pales again.
      const high = still ? 1 : ease(0.3, 3.3, t);
      move(sky, 0, mix(skyWait, 0, high) + skyWait * 0.9 * down);
      for (const k of kites) {
        const p = poseOf(k, t, wind, f);
        move(k.el, p.x, p.y, ` rotate(${p.r.toFixed(3)}deg) scale(${p.s.toFixed(4)})`);
        k.bow.style.transform = t < 1 ? `rotate(${(Math.sin(t * 46 + k.side) * 0.9 * (1 - ease(0.5, 1, t))).toFixed(3)}deg)` : "";
      }
      const come = still ? 1 : clamp((t - 2.75) / 1.45), up = (1 - land(come)) * h * 0.86;
      move(frame, 0, up - down * h * 0.86, ` scale(${mix(1, 0.7, down).toFixed(4)})`);
      frame.style.opacity = come > 0 ? "1" : "0";
      const bloom = still ? 1 : ease(3.95, 4.75, t);
      spray.style.transform = `scale(${mix(0.55, 1, bloom).toFixed(4)}) rotate(${mix(-26, 0, bloom).toFixed(2)}deg)`;
      spray.style.opacity = `${clamp(bloom * 2)}`;
      const read = Math.min(still ? 1 : ease(4.2, 5, t), 1 - ease(0.03, 0.3, at));
      words.style.opacity = `${read}`;
      move(words, 0, (still ? 0 : (1 - ease(4.2, 5.05, t)) * 26) - down * h * 0.3);
      // The clouds: two that stay, far off, and two that come by close to the camera, on both ways.
      move(far, 0, (1 - high) * -h * 0.22 - down * h * 0.34);
      move(low, 0, (1 - high) * -h * 0.5 - down * h * 0.55);
      const climb = still ? 1 : (t - 0.85) / 2.1, by = climb > 0 && climb < 1, near = clamp((at - 0.1) / (WHITE - 0.06));
      for (const [el, side] of [[left, -1], [right, 1]] as const) {
        const u = by ? clamp(climb * 1.12 - (side > 0 ? 0.12 : 0)) : 0;
        if (by) move(el, side * w * (0.12 + u * 0.3), mix(-1, 1.25, u) * h, ` scale(${mix(0.9, 1.7, u).toFixed(3)})`);
        else move(el, side * w * mix(0.02, 0.62, near * near), mix(1.05, -0.12, near) * h, ` scale(${mix(0.8, 2.5, near).toFixed(3)})`);
        el.style.opacity = by ? `${ease(0, 0.12, u) * (1 - ease(0.86, 1, u))}` : at > 0.08 ? "1" : "0";
      }
    }
    if (at > 0.02) move(white, 0, mix(h + bank, -0.03 * h, ease(-0.05, WHITE + 0.05, at)));

    if (!pen || gone) return;
    pen.setTransform(dpr, 0, 0, dpr, 0, 0);
    pen.clearRect(0, 0, w, h);
    if (waits) return;
    const force = forceAt(wind) + (f > 0 ? Math.abs(freshAt(f)) * 14 : 0);
    for (const k of kites) {
      const p = poseOf(k, t, wind, f), size = k.box.w * p.s;
      drawTails(pen, (late) => (still || (t >= TOTAL && f < 0) ? on(k, p, 0.5, 0.9) : on(k, poseOf(k, Math.max(0, t - late), wind, f < 0 ? f : Math.max(0, f - late)), 0.5, 0.9)), { long: k.box.h * tails * p.s, apart: size * 0.034, broad: size * 0.05, lean: (w > 760 ? 13 : 5) * DEG, t: wind, force, late: 0.62 });
    }
    const width = (w > 760 ? 2 : 1.6) * mix(1, 1.25, down);
    for (const k of kites) drawLine(pen, lineOf(k, poseOf(k, t, wind, f), t, wind, f), width);
  };

  const measure = () => {
    w = stage.offsetWidth; h = stage.offsetHeight;
    dpr = fitCanvas(canvas, w, h);
    bank = white.querySelector("img")?.offsetHeight ?? 0;
    tails = w > 760 ? 2.1 : 2.9;
    for (const k of kites) {
      k.box = { x: k.el.offsetLeft, y: k.el.offsetTop, w: k.el.offsetWidth, h: k.el.offsetHeight };
      k.lean = parseFloat(getComputedStyle(k.el).getPropertyValue("--lean")) || 0;
    }
    frameBox = { w: frame.offsetWidth, h: frame.offsetHeight };
    foot = frame.offsetTop + frameBox.h; middle = frame.offsetLeft + frameBox.w / 2;
    // Just clear of the round tag at the foot of the frame.
    cross = foot + frameBox.w * 0.1 + 8;
    if (born === null && !settled) {
      // Where the CSS lets them wait: that is where they set off.
      for (const k of kites) { k.el.style.transform = ""; const m = new DOMMatrixReadOnly(getComputedStyle(k.el).transform); k.wait = { x: m.e, y: m.f, r: Math.atan2(m.b, m.a) / DEG, s: Math.hypot(m.a, m.b) }; }
      sky.style.transform = "";
    }
    skyWait = -(sky.offsetHeight - h);
  };

  const stops: (() => void)[] = [];
  if (still) {
    const look = () => { measure(); draw(); }, sizes = new ResizeObserver(look);
    sizes.observe(stage); sizes.observe(frame);
    look();
    stops.push(() => sizes.disconnect());
  } else {
    measure();
    stops.push(held(reel, stage, {
      measure,
      draw: (next) => {
        at = next;
        if (at > WHITE) armed = true;
        else if (at < 0.012 && armed) { armed = false; if (settled) { fresh = performance.now(); stage.dataset.fresh = String(Number(stage.dataset.fresh ?? 0) + 1); } }
        draw();
      },
    }), blow(stage, draw));
    const sizes = new ResizeObserver(() => { measure(); draw(); });
    sizes.observe(frame);
    const skip = () => { if (born !== null && !settled && !hurry) hurry = { since: performance.now(), from: clock() }; };
    window.addEventListener(SKIP_OPENING_EVENT, skip);
    stops.push(() => { sizes.disconnect(); window.removeEventListener(SKIP_OPENING_EVENT, skip); });
  }

  return {
    open: () => {
      if (still) { settled = true; measure(); draw(); return; }
      born = performance.now();
      draw();
    },
    stop: () => {
      over = true;
      for (const end of stops) end();
      delete stage.dataset.fresh;
      for (const el of [sky, frame, spray, words, white, far, low, left, right, canvas, ...kites.flatMap((k) => [k.el, k.bow])]) el.removeAttribute("style");
    },
  };
}
