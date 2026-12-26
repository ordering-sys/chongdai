import { animate, type AnimationPlaybackControls } from "motion/react";
import { clamp, cue, ease, held, mix, play, wayTo } from "./film";
import { placeOf, pulled, type Strip } from "./strip";
import { scroller } from "./watch";

/** In screens of scroll: before the first photograph has had its time, and after the last one. */
const LEAD = 0.16, TAIL = 0.3;
/** Which part of the way from one photograph to the next the paper moves in; for the rest of it a photograph is held. */
const SETS_OFF = 0.17, ARRIVES = 0.83;
/** How long the paper takes when a guest asks for a photograph, or lets go of the paper (s). */
const STEP = 0.5;
/** A page that doesn't get to the photograph it was sent to is followed again after this long (ms). */
const LOST = 2600;

/** Screens of scroll from one photograph to the next: a long album goes by a little faster. */
const paceOf = (count: number) => clamp(4.2 / Math.max(1, count - 1), 0.34, 0.6);
/** The moment photograph `i` stands in the middle of the window. */
export const restOf = (i: number, count: number) => LEAD + i * paceOf(count);
/** How long the whole gallery is held (`--len` of its reel). One photograph just goes by. */
export const lengthOf = (count: number) => (count > 1 ? restOf(count - 1, count) + TAIL : 0);

export type GalleryFilm = {
  stop: () => void;
  /** Goes to a photograph: the paper at once, the page along behind it. */
  go: (index: number) => void;
  /** The strip or the window has other measures. */
  redraw: () => void;
  /** A finger has the paper, `by` pixels from where it took it; null: it has let go, and `go` says where to. */
  pull: (by: number | null) => void;
};
type Options = { count: number; measures: () => { strip: Strip; width: number }; put: (x: number) => void; arrive: (index: number) => void };

/**
 * "The Painted Handscroll" as a film. The gallery is held on the screen while the guest
 * scrolls, and the paper unrolls by itself from one roller to the other: a photograph stands
 * in the middle for a while, the landscape goes on along its river, the next one comes.
 * Scrolling up winds it back. When the page stops between two, the paper goes on to the nearer.
 *
 * What is shown depends only on where the page is. A button, the index or a finger moves the
 * paper first and sends the page after it; until the page has come, the paper waits there
 * (`sent`). `off` is how far the paper still is from its place, so no change is ever a jump.
 */
export function galleryFilm(reel: HTMLElement, stage: HTMLElement, { count, measures, put, arrive }: Options): GalleryFilm {
  const part = (name: string) => stage.querySelector<HTMLElement>(name)!;
  const title = part(".sp-room-title"), mist = part(".sp-mist"), light = part(".sp-daylight"), river = part(".sp-river");
  const last = count - 1, pace = paceOf(count), length = lengthOf(count);
  let now: number | null = null, height = 0, x = 0, off = 0, aim = -1, sent: number | null = null, sentAt = 0, taken: number | null = null;
  let moving: AnimationPlaybackControls | null = null, leaving = 0;

  const placeAt = (at: number) => {
    const p = clamp((at - LEAD) / pace, 0, last), i = Math.min(Math.floor(p), Math.max(0, last - 1));
    return i + ease(SETS_OFF, ARRIVES, p - i);
  };
  /** Where the film has the paper, without what a hand has done to it. */
  const due = () => {
    const { strip, width } = measures(), at = now ?? 0;
    if (sent !== null) return placeOf(strip, sent, width);
    const place = placeAt(at), i = Math.min(Math.floor(place), Math.max(0, last - 1));
    // While the scene comes up, the first photograph is drawn out from the right roller.
    return mix(placeOf(strip, i, width), placeOf(strip, Math.min(last, i + 1), width), place - i) + (1 - ease(-0.82, -0.08, at)) * width * 0.42;
  };
  const show = () => { if (taken === null) put((x = due() + off)); };
  /** From where the paper is now to where it should be. */
  const glide = () => {
    moving?.stop();
    off = x - due();
    moving = animate(off, 0, { duration: STEP, ease: [0.3, 0, 0.18, 1], onUpdate: (v) => { off = v; show(); } });
  };
  const byHand = () => { if (sent !== null) { sent = null; glide(); play(); } };

  const stop = held(reel, stage, {
    lag: 110,
    leave: () => { now = null; },
    measure: () => {
      // The phone was turned: the page is put back to the same moment of the film.
      const was = height;
      height = stage.offsetHeight;
      if (was && was !== height && now !== null && now > 0 && now < length) cue(reel, stage, sent === null ? now : restOf(sent, count));
    },
    rest: (at) => (taken !== null || sent !== null || at < 0 || at > restOf(last, count) + TAIL * 0.6 ? at : restOf(Math.round(clamp((at - LEAD) / pace, 0, last)), count)),
    draw: (at) => {
      now = at;
      const into = ease(-0.72, -0.24, at);
      title.style.opacity = `${into}`;
      title.style.transform = `translate3d(0, ${(1 - into) * 22}px, 0)`;
      mist.style.opacity = `${1 - ease(-0.78, -0.22, at)}`;
      river.style.clipPath = `inset(0 ${(1 - ease(-0.5, 0.06, at)) * 100}% 0 0)`;
      const day = clamp((at + 0.7) / (length + 1.1));
      light.style.transform = `translate3d(${-70 + day * 190}%, 0, 0)`;
      light.style.opacity = `${ease(0, 0.2, day) * (1 - ease(0.8, 1, day))}`;
      if (sent !== null && (Math.abs(at - restOf(sent, count)) < 0.01 || performance.now() - sentAt > LOST)) byHand();
      show();
      const near = Math.round(placeAt(at));
      if (sent === null && taken === null && near !== aim) arrive((aim = near));
    },
  });
  // A guest who scrolls while the page is still on its way has it back.
  const over = new AbortController();
  for (const name of ["wheel", "touchmove"]) window.addEventListener(name, () => { if (taken === null) byHand(); }, { passive: true, signal: over.signal });

  /** Takes the page to a photograph's moment: by the app's own Lenis where it runs (it follows links on the page); in a preview's box the page is simply put there. */
  const send = (index: number) => {
    const mark = document.getElementById(`sp-photo-${index}`);
    if (!mark || scroller(reel) || !document.documentElement.classList.contains("lenis")) return cue(reel, stage, restOf(index, count));
    const link = document.createElement("a");
    link.href = `#${mark.id}`;
    link.hidden = true;
    link.addEventListener("click", (e) => e.preventDefault());
    document.body.append(link);
    link.click();
    link.remove();
  };

  return {
    stop: () => {
      stop();
      over.abort();
      moving?.stop();
      window.clearTimeout(leaving);
      for (const el of [title, mist, light, river]) el.removeAttribute("style");
    },
    go: (index) => {
      taken = null;
      aim = sent = index;
      sentAt = performance.now();
      glide();
      // The page goes after the finger's very last event, which would stop the app's own Lenis again.
      window.clearTimeout(leaving);
      leaving = window.setTimeout(() => {
        if (sent !== index) return;
        const at = restOf(index, count), there = now !== null && Math.abs(now - at) < 0.01 && Math.abs(wayTo(reel, stage, at)) < 2;
        send(index);
        // Already there (a pull that came back): no arrival will be drawn, so the paper follows the page again from here.
        if (there) sent = null;
      }, 40);
    },
    redraw: show,
    pull: (by) => {
      if (by === null) { taken = null; return; }
      if (taken === null) { moving?.stop(); taken = x; }
      const { strip, width } = measures();
      put((x = pulled(strip, taken, by, width)));
    },
  };
}
