import { cancelFrame, frame, type FrameData } from "motion/react";
import { clamp, ease, scroller } from "./film";

/** How long one photograph has the screen while the reel plays (ms), and how long a guest must rest before it goes on. */
const EACH = 3600, REST = 1300;

/** Which photograph is shown at `q` (0–1) of the reel: each one stands still for a while, then glides to the next. */
export const photoAt = (q: number, n: number) => {
  const at = clamp(q) * (n - 1), k = Math.min(n - 2, Math.floor(at));
  return k + ease(0.2, 0.8, at - k);
};

/**
 * Plays the gallery by scrolling the page itself, a little in every frame of the loop Lenis runs in, so
 * Lenis always knows where the page is and a guest can take over in the middle of a movement. It goes the way the
 * guest was going, begins after they have rested, and ends on the last (or first) photograph; it never
 * carries them past the gallery. In a preview's own box it only moves when asked (`go`).
 */
export function playReel(el: HTMLElement, n: number, paused: () => boolean) {
  const root = scroller(el), page = root ?? document.documentElement, over = new AbortController();
  let way = 1, speed = 0, exact = 0, mine = page.scrollTop, rested = 0, held = false, near = false, brought = true;
  let trip: { from: number; to: number; t: number; ms: number } | null = null;
  const view = () => (root ? root.clientHeight : window.innerHeight);
  const put = (y: number) => {
    exact = y;
    page.scrollTo({ top: y, behavior: "instant" });
    mine = page.scrollTop;
  };
  const stop = () => { trip = null; speed = 0; rested = 0; };
  const span = () => {
    const start = page.scrollTop + el.getBoundingClientRect().top - (root ? root.getBoundingClientRect().top + root.clientTop : 0);
    return { start, end: start + el.offsetHeight - view() };
  };

  const step = ({ delta }: FrameData) => {
    const now = page.scrollTop, ms = Math.min(delta, 50);
    if (Math.abs(now - mine) > 1.5) {
      way = now > mine ? 1 : -1;
      brought = true;
      mine = now;
      return stop();
    }
    if (trip) {
      trip.t += ms;
      put(trip.from + (trip.to - trip.from) * ease(0, 1, trip.t / trip.ms));
      if (trip.t >= trip.ms) stop();
      return;
    }
    if (root || held || paused() || document.querySelector("dialog[open]")) return stop();
    rested += ms;
    if (rested < REST) return;
    const { start, end } = span();
    // Brought up to the first photograph (the Photos tab, or the previous button): nothing is left above, so it plays on down.
    if (brought && way < 0 && Math.abs(now - start) < 2) way = 1;
    const left = way > 0 ? end - now : now - start;
    // Only while the reel fills the screen, or has all but reached its place.
    if (left < 1 || now < start - view() * 0.12 || now > end + view() * 0.12) return void (speed = 0);
    brought = false;
    if (!speed) exact = now;
    // Sets off gently, and slows down before the last photograph.
    const full = (end - start) / (n - 1) / EACH;
    speed += (Math.min(full, left / 700) - speed) * (1 - Math.exp(-ms / 420));
    put(exact + way * Math.min(left, Math.max(speed, 0.012) * ms));
  };

  const watch = new IntersectionObserver(([e]) => {
    if (e.isIntersecting === near) return;
    near = e.isIntersecting;
    mine = page.scrollTop;
    if (near) frame.read(step, true);
    else { cancelFrame(step); stop(); }
  }, { root });
  watch.observe(el);
  // A guest's hand comes first, before the page has even moved.
  const on = (names: string[], f: () => void) => names.forEach((name) => window.addEventListener(name, f, { passive: true, capture: true, signal: over.signal }));
  on(["wheel", "keydown", "pointerdown"], stop);
  on(["touchstart"], () => { held = true; stop(); });
  on(["touchend", "touchcancel"], () => { held = false; stop(); });

  return {
    /** Glides to photograph `i`. */
    go(i: number) {
      const { start, end } = span(), to = start + ((end - start) * clamp(i, 0, n - 1)) / (n - 1), from = page.scrollTop;
      way = to < from ? -1 : 1;
      brought = true;
      mine = from;
      trip = { from, to, t: 0, ms: 1100 };
    },
    end() { over.abort(); watch.disconnect(); cancelFrame(step); },
  };
}
