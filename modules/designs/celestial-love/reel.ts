import { cancelFrame, frame, type FrameData } from "motion/react";
import { drawnScale, scrollRoot } from "./scroll-root";

/** How long one photo has while the chart plays, how long a guest must rest before it goes on, and how long after they chose a photo themselves (ms). */
const EACH = 3800, REST = 1300, CHOSEN = 4000;
/** How far the picture runs behind the scroll (ms): only enough to join the steps of a thumb. */
const LAG = 80;

export const clamp = (v: number, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, v));
/** How far `v` has gone from `a` to `b`, setting off and arriving gently. */
export const ease = (a: number, b: number, v: number) => {
  const t = clamp((v - a) / (b - a));
  return t * t * t * (t * (t * 6 - 15) + 10);
};

/**
 * Keyframes held by a paused animation, shown at any moment `at` (0 to 1). Nothing is
 * written to the element's `style`: the app has page-wide rules that look for style
 * attributes, and each change would make the browser restyle the whole page.
 */
export function wind(el: Element | null | undefined, frames: Keyframe[]) {
  const film = el?.animate(frames, { duration: 1000, fill: "both" });
  film?.pause();
  return { to: (at: number) => { if (film) film.currentTime = clamp(at) * 1000; }, end: () => film?.cancel() };
}

type Options = {
  /** The guest stopped it. */
  paused: () => boolean;
  /** Photo `i` has loaded, or failed: it never plays on to an empty frame. */
  ready: (i: number) => boolean;
  /** `at` is the place in the album: 0 is the first photo, 1.5 halfway from the second to the third. */
  draw: (at: number) => void;
};

/**
 * The chart's one loop, in the frame loop Lenis runs in, only while the gallery is on
 * screen. The scroll position alone says which photo is shown, so it runs both ways and
 * a stop is a still. It also plays by itself, by scrolling the page a little in every
 * frame: Lenis then always knows where the page is, and a guest can take over in the
 * middle of a movement. It goes the way the guest was going, begins after they have
 * rested, and ends on the last (or first) photo; it never carries them past the gallery.
 * In a preview's own box it moves only when asked (`go`).
 */
export function playReel(el: HTMLElement, n: number, { paused, ready, draw }: Options) {
  const root = scrollRoot(el), page = root ?? document.documentElement, over = new AbortController();
  let way = 1, speed = 0, exact = 0, mine = page.scrollTop, rested = 0, held = false, near = false, brought = true;
  let trip: { from: number; to: number; t: number; ms: number } | null = null;
  let shown = -1, next = 0, snap = true;

  const view = () => (root ? root.clientHeight : window.innerHeight);
  const span = () => {
    const box = el.getBoundingClientRect(), scale = root ? drawnScale(root) : 1;
    const start = page.scrollTop + (root ? (box.top - root.getBoundingClientRect().top) / scale - root.clientTop : box.top);
    return { start, end: start + Math.max(1, box.height / scale - view()) };
  };
  const put = (y: number) => {
    exact = y;
    page.scrollTo({ top: y, behavior: "instant" });
    mine = page.scrollTop;
  };
  const stop = () => { trip = null; speed = 0; rested = Math.min(rested, 0); };
  const render = () => draw(shown);

  /** Moves the page, if it is the chart's turn. */
  const play = (ms: number, start: number, end: number) => {
    const now = page.scrollTop;
    if (Math.abs(now - mine) > 1.5) {
      way = now > mine ? 1 : -1;
      brought = true;
      mine = now;
      rested = 0;
      return stop();
    }
    if (trip) {
      trip.t += ms;
      put(trip.from + (trip.to - trip.from) * ease(0, 1, trip.t / trip.ms));
      if (trip.t >= trip.ms) { trip = null; speed = 0; }
      return;
    }
    if (root || held || paused() || document.querySelector("dialog[open]")) return stop();
    rested += ms;
    if (rested < REST) return;
    // Brought up to the first photo (the Photos tab, or a button): nothing is left above, so it plays on down.
    if (brought && way < 0 && Math.abs(now - start) < 2) way = 1;
    const left = way > 0 ? end - now : now - start, each = (end - start) / (n - 1);
    // Only while the chart fills the screen, or has all but reached its place.
    if (left < 1 || now < start - view() * 0.12 || now > end + view() * 0.12) return void (speed = 0);
    const place = (now - start) / each;
    if (!ready(clamp(way > 0 ? Math.floor(place + 0.02) + 1 : Math.ceil(place - 0.02) - 1, 0, n - 1))) return void (speed = 0);
    brought = false;
    if (!speed) exact = now;
    // Sets off gently, and slows down before the last photo.
    speed += (Math.min(each / EACH, left / 700) - speed) * (1 - Math.exp(-ms / 420));
    put(exact + way * Math.min(left, Math.max(speed, 0.012) * ms));
  };

  const step = ({ delta }: FrameData) => {
    const ms = Math.min(delta, 50), { start, end } = span();
    play(ms, start, end);
    const goal = clamp((page.scrollTop - start) / (end - start)) * (n - 1);
    next = snap ? goal : goal + (next - goal) * Math.exp(-ms / LAG);
    if (Math.abs(goal - next) < 0.0005) next = goal;
    snap = false;
    if (next === shown) return;
    shown = next;
    frame.render(render);
  };

  const watch = new IntersectionObserver(([e]) => {
    if (e.isIntersecting === near) return;
    near = e.isIntersecting;
    mine = page.scrollTop;
    snap = true;
    if (near) frame.read(step, true);
    else { cancelFrame(step); rested = 0; stop(); }
  }, { root, rootMargin: "25% 0px" });
  watch.observe(el);
  // A guest's hand comes first, before the page has even moved.
  const on = (names: string[], f: () => void) => names.forEach((name) => window.addEventListener(name, f, { passive: true, capture: true, signal: over.signal }));
  const hand = () => { rested = Math.min(rested, 0); stop(); };
  on(["wheel", "keydown", "pointerdown"], hand);
  on(["touchstart"], () => { held = true; hand(); });
  on(["touchend", "touchcancel"], () => { held = false; hand(); });

  const placeOf = (i: number) => { const { start, end } = span(); return start + ((end - start) * clamp(i, 0, n - 1)) / (n - 1); };
  const chosen = (to: number) => {
    way = to < page.scrollTop ? -1 : 1;
    brought = true;
    speed = 0;
    rested = REST - CHOSEN;
  };
  return {
    /** Glides to photo `i`, through the ones between. */
    go(i: number) {
      const to = placeOf(i), from = page.scrollTop, away = Math.abs(to - from) / (placeOf(1) - placeOf(0));
      chosen(to);
      mine = from;
      trip = { from, to, t: 0, ms: Math.min(2200, 850 + 250 * away) };
    },
    /** Is at photo `i` at once (behind a dialog that is closing). */
    jump(i: number) {
      const to = placeOf(i);
      chosen(to);
      trip = null;
      snap = true;
      put(to);
    },
    /** The play button was pressed: no waiting. */
    now() { rested = REST; },
    end() { over.abort(); watch.disconnect(); cancelFrame(step); cancelFrame(render); },
  };
}
