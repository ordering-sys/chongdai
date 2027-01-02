import { BESIDE, rigging, TURN_MS, type Card } from "./mobile";
import { spare } from "./quality";
import { covered } from "@/modules/designs/shared/quiet";

/** How long a print is looked at before the mobile turns by itself, and how long the page must have stood still. */
const DWELL = 5000,
  STILL = 250;
export const other = (c: Card): Card => (c === "a" ? "b" : "a");

/** What React draws. */
export type Look = {
  /** The clamp in front, and the photograph on each. */
  front: Card;
  held: Record<Card, number>;
  playing: boolean;
  /** Both prints held side by side, from left to right. */
  pair: Card[] | null;
  /** A photograph that could not be opened. */
  failed: number | null;
  /** To be read out: a photograph the guest chose. */
  said: number | null;
};

/**
 * Runs the photo mobile. Three things are kept apart: the photograph in front (`settled`, chosen in the strip), the one
 * on the other clamp, and `want`, what the guest asked for last. A new choice counts only when a turn has settled.
 * With three photographs or more the other clamp gets a new picture only while it hangs behind the front print.
 */
export class Turns {
  private look: Look;
  private tell = new Set<() => void>();
  private rig: ReturnType<typeof rigging> | null = null;
  /** The moment of the turn (0–1) and where it is going. */
  private u = 0;
  private to = 0;
  private way: 1 | -1 = 1;
  private raf = 0;
  private last = 0;
  private dwell = 0;
  private token = 0;
  private want: number | null = null;
  private loading = false;
  private asked = false;
  private seen = false;
  private moved = 0;

  constructor(
    private urls: string[],
    private reduced: boolean,
  ) {
    this.look = {
      front: "a",
      held: { a: 0, b: Math.min(1, urls.length - 1) },
      playing: !reduced && urls.length > 1,
      pair: null,
      failed: null,
      said: null,
    };
  }
  read = () => this.look;
  subscribe = (f: () => void) => {
    this.tell.add(f);
    return () => {
      this.tell.delete(f);
    };
  };
  private set(change: Partial<Look>) {
    this.look = { ...this.look, ...change };
    for (const f of this.tell) f();
  }
  get settled() {
    return this.look.held[this.look.front];
  }
  private get turning() {
    return this.u > 0 && this.u < 1;
  }

  /* --- The clock --- */
  private halt() {
    cancelAnimationFrame(this.raf);
    this.raf = 0;
    window.clearTimeout(this.dwell);
  }
  private run() {
    window.clearTimeout(this.dwell);
    if (this.raf) return;
    this.last = 0;
    const step = (t: number) => {
      const by = Math.min(64, this.last ? t - this.last : 16) / TURN_MS,
        d = this.to - this.u;
      this.last = t;
      this.u = Math.abs(d) <= by ? this.to : this.u + Math.sign(d) * by;
      this.rig?.draw(this.u);
      this.raf = this.u === this.to ? 0 : requestAnimationFrame(step);
      if (!this.raf) this.arrive();
    };
    this.raf = requestAnimationFrame(step);
  }
  private arrive() {
    const { front, held } = this.look,
      back = other(front);
    if (this.u === BESIDE) return this.set({ pair: this.way === 1 ? [front, back] : [back, front] });
    const landed = this.u === 1 ? back : front,
      said = this.asked ? held[landed] : this.look.said;
    this.u = this.to = 0;
    this.rig?.rest(landed);
    const want = this.want;
    this.want = null;
    if (want !== null && want !== held[landed]) {
      this.set({ front: landed, pair: null });
      void this.bring(want);
      return;
    }
    this.asked = false;
    this.set({ front: landed, pair: null, said });
    this.prepare();
    this.wait();
  }
  /** While it hangs behind the front print, the other clamp gets the photograph that comes next. */
  private prepare() {
    const { front, held } = this.look,
      next = this.settled + 1,
      back = other(front);
    if (this.urls.length > 2 && next < this.urls.length && held[back] !== next && !spare())
      this.set({ held: { ...held, [back]: next } });
  }
  /** One clock: five seconds of a settled print that can be seen, on a page that stands still. */
  private wait() {
    window.clearTimeout(this.dwell);
    if (!this.look.playing || this.reduced || !this.seen || covered() || this.u !== 0 || this.loading) return;
    if (this.settled >= this.urls.length - 1) return this.set({ playing: false });
    this.dwell = window.setTimeout(() => {
      if (this.seen && !covered() && Date.now() - this.moved >= STILL) void this.bring(this.settled + 1);
      else this.wait();
    }, DWELL);
  }

  /** Puts photograph `i` in front (or beside) with one half turn, however far away it is. */
  private async bring(i: number, to = 1) {
    const token = ++this.token;
    this.loading = true;
    // The last good picture stays in front until the next one is ready.
    const img = new Image();
    img.src = this.urls[i];
    const ready = await img.decode().then(
      () => true,
      () => false,
    );
    if (token !== this.token) return;
    this.loading = false;
    if (!ready) {
      this.asked = false;
      return this.set({ failed: i, playing: false });
    }
    const { front, held } = this.look,
      back = other(front);
    if (held[back] !== i) this.set({ held: { ...held, [back]: i } });
    if (this.reduced) return this.set(to === 1 ? { front: back, pair: null, said: i } : { pair: [front, back] });
    this.way = i > held[front] ? 1 : -1;
    this.rig?.rest(front, this.way);
    this.to = to;
    // Two frames: the picture is on its clamp by then.
    requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        if (token === this.token && this.rig) this.run();
      }),
    );
  }

  /* --- What the guest asks for --- */
  /** In the middle of a turn, a print that is on the arm comes to the front the shorter way; any other waits until the arm has settled. */
  choose = (i: number) => {
    const { front, held } = this.look,
      back = other(front);
    if (i < 0 || i >= this.urls.length) return;
    this.asked = true;
    this.set({ playing: false, failed: null, said: null });
    if (this.turning) {
      const here = i === held[front] || i === held[back];
      this.want = here ? null : i;
      this.to = i === held[front] ? 0 : i === held[back] ? 1 : this.u < BESIDE ? 0 : 1;
      this.set({ pair: null });
      return this.run();
    }
    if (i !== this.settled) return void this.bring(i);
    this.token++;
    this.loading = this.asked = false;
    this.set({ said: i, pair: null });
  };
  /** Holds both prints side by side; a second press puts the first one back. */
  compare = () => {
    const { front, held, pair } = this.look,
      n = this.urls.length;
    if (pair) return this.choose(held[front]);
    this.asked = true;
    this.set({ playing: false, failed: null, said: null });
    if (this.turning) {
      this.want = null;
      this.to = BESIDE;
      return this.run();
    }
    // With two it is the other one; otherwise the next, or the one before the last.
    void this.bring(
      n === 2 ? held[other(front)] : this.settled === n - 1 ? this.settled - 1 : this.settled + 1,
      BESIDE,
    );
  };
  /** Play, pause, or from the first again. */
  toggle = () => {
    if (this.look.playing) {
      this.halt();
      this.token++;
      this.loading = false;
      return this.set({ playing: false });
    }
    const first = this.settled === this.urls.length - 1 && this.u === 0;
    this.asked = false;
    this.set({ playing: true, failed: null, said: null });
    if (first) return void this.bring(0);
    if (!this.turning) return this.wait();
    if (this.to === BESIDE) this.to = 1;
    this.set({ pair: null });
    this.run();
  };
  /** The full-screen viewer opens: everything stays as it is. */
  rest = () => {
    this.halt();
    this.set({ playing: false });
  };
  /** It closes on photograph `i`. */
  back = (i: number) => {
    const { held, pair } = this.look;
    if (pair ? i !== held.a && i !== held.b : i !== this.settled) this.choose(i);
  };

  /** Starts on the page; returns how to leave it. */
  mount(stage: HTMLElement) {
    if (this.reduced || this.urls.length < 2) return () => {};
    const rig = (this.rig = rigging(stage)),
      over = new AbortController();
    rig.rest(this.look.front, 1);
    this.prepare();
    let still = 0,
      near = false,
      wide = stage.offsetWidth;
    const go = () => {
      if (!this.seen) return;
      if (this.turning) {
        if (this.to !== this.u && (this.look.playing || this.asked)) this.run();
      } else this.wait();
    };
    /** Out of sight the arm stops where it is; back in sight it goes on only if the guest had left it playing. */
    const look = () => {
      const seen = near && !covered();
      if (seen === this.seen) return;
      this.seen = seen;
      if (seen) go();
      else this.halt();
    };
    const io = new IntersectionObserver(
      ([e]) => {
        near =
          e.intersectionRect.height >=
          Math.min(e.boundingClientRect.height * 0.6, (e.rootBounds?.height ?? window.innerHeight) * 0.55);
        look();
      },
      { threshold: [0, 0.2, 0.4, 0.5, 0.6, 0.8, 1] },
    );
    io.observe(stage);
    document.addEventListener("visibilitychange", look, { signal: over.signal });
    const sheets = new MutationObserver(look);
    sheets.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ["open"] });
    window.addEventListener(
      "scroll",
      () => {
        this.moved = Date.now();
        if (near && !this.asked) this.halt();
        window.clearTimeout(still);
        still = window.setTimeout(go, STILL);
      },
      { passive: true, capture: true, signal: over.signal },
    );
    const size = new ResizeObserver(() => {
      if (stage.offsetWidth === wide) return;
      wide = stage.offsetWidth;
      rig.build();
    });
    size.observe(stage);
    return () => {
      over.abort();
      io.disconnect();
      sheets.disconnect();
      size.disconnect();
      window.clearTimeout(still);
      this.halt();
      this.token++;
      rig.end();
      this.rig = null;
      this.seen = false;
      this.u = this.to = 0;
    };
  }
}
