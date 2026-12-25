import { DEGREES } from "./detents";
import { clamp, cue, ease, held, mix } from "./film";
import { ringOf } from "./ring";
import { scroller } from "./watch";

/** In screens of scroll: before the first photo has had its time, and after the last one. */
const LEAD = 0.24, TAIL = 0.34;
/** Which part of the way from one photo to the next the wheel turns in; for the rest of it a photo is held. */
const SETS_OFF = 0.2, ARRIVES = 0.8;
/** The angle between two photographs on their wheel. Its middle is 2.1 widths under the frame (`.ed-print` in gallery.css), so the two never touch. */
const SWING = 27;

/** Screens of scroll from one photo to the next: a long album goes by a little faster. */
const paceOf = (count: number) => clamp(4.4 / Math.max(1, count - 1), 0.34, 0.62);
/** The moment photo `i` stands in the middle of its time. */
export const restOf = (i: number, count: number) => LEAD + i * paceOf(count);
/** How long the whole gallery is held (`--len` of its reel). */
export const lengthOf = (count: number) => restOf(count - 1, count) + TAIL;

export type GalleryFilm = {
  stop: () => void;
  /** Goes to a photograph; the wheel runs past the ones between. */
  go: (index: number) => void;
  /** A finger has the ring at this place: the page goes with it. */
  drag: (place: number) => void;
};

/**
 * "The Rotating Jade Medallion" as a film. The gallery is held on screen while the guest
 * scrolls, and nothing has to be tapped: the medallion turns by itself, one detent for each
 * photograph, and the photographs, set on a great wheel under the same hand, swing through
 * the frame with it. Each is held for a while, the camera drawing slowly back from it.
 * Scrolling up turns everything the other way. When the page stops, the wheel goes on to the
 * nearest photograph. At the end the next sheet comes up over it all.
 *
 * What is shown depends only on where the page is, so a button, the index and a finger on the
 * ring don't turn anything: they take the page to the right moment.
 */
export function galleryFilm(reel: HTMLElement, stage: HTMLElement, count: number, arrive: (index: number) => void): GalleryFilm {
  const part = (name: string) => stage.querySelector<HTMLElement>(name);
  const frame = part(".ed-frame-place")!, prints = [...stage.querySelectorAll<HTMLElement>(".ed-print")], moves = prints.map((p) => p.firstElementChild as HTMLElement);
  const sheen = part(".ed-sheen")!, title = part(".ed-room-title")!, stone = part(".ed-room-stone")!, glow = part(".ed-room-glow")!, shade = part(".ed-room-shade")!;
  const dial = part(".ed-dial-place"), light = part(".ed-bezel-light > i"), line = part(".ed-index-line"), keys = [...stage.querySelectorAll<HTMLElement>(".ed-step")];
  const turn = dial && ringOf(dial);
  const last = count - 1, pace = paceOf(count), length = lengthOf(count);
  let aim = -1, beside = false, inHand = false;

  const placeAt = (at: number) => {
    const x = clamp((at - LEAD) / pace, 0, last), i = Math.floor(x);
    return i + ease(SETS_OFF, ARRIVES, x - i);
  };
  /** The moment the ring stands at a place between two photos: `placeAt` the other way round. */
  const momentOf = (place: number) => {
    const p = clamp(place, 0, last), i = Math.floor(p), f = p - i;
    if (f < 0.001) return restOf(i, count);
    let from = SETS_OFF, to = ARRIVES;
    for (let k = 0; k < 16; k++) { const mid = (from + to) / 2; if (ease(SETS_OFF, ARRIVES, mid) < f) from = mid; else to = mid; }
    return LEAD + (i + from) * pace;
  };

  const stop = held(reel, stage, {
    lag: 110,
    measure: () => { beside = getComputedStyle(stage).getPropertyValue("--beside").trim() === "1"; },
    rest: (at) => (inHand || at < 0 || at > restOf(last, count) + TAIL * 0.6 ? at : restOf(Math.round(clamp((at - LEAD) / pace, 0, last)), count)),
    draw: (at) => {
      // In: the first photo and the ring swing to their places while the scene is still coming up.
      const into = ease(-0.9, -0.12, at), out = clamp(at - length), place = placeAt(at) - (1 - ease(-0.85, -0.2, at)) * 0.999;
      frame.style.transform = `translate3d(0, ${mix(9, 0, into) - ease(0, 1, out) * 5}%, 0) scale(${mix(0.86, 1, into) * (1 - out * 0.06)})`;
      title.style.opacity = `${ease(-0.72, -0.3, at) * (beside ? 1 : 1 - ease(0.35, 0.8, place))}`;
      title.style.transform = `translate3d(0, ${mix(26, 0, into)}px, 0)`;
      stone.style.transform = `translate3d(0, ${mix(3, -3, clamp((at + 1) / (length + 2)))}%, 0) scale(${mix(1.02, 1.12, clamp((at + 1) / (length + 2)))})`;
      glow.style.transform = `translate3d(${mix(-16, 16, clamp(at / length))}%, 0, 0)`;
      shade.style.opacity = `${out * 0.62}`;

      for (let i = 0; i < count; i++) {
        const away = place - i, near = Math.abs(away) < 0.995;
        prints[i].style.visibility = near ? "visible" : "hidden";
        if (!near) continue;
        prints[i].style.transform = `rotate(${(away * SWING).toFixed(3)}deg)`;
        moves[i].style.transform = `scale(${(1.045 - clamp((at - restOf(i, count)) / pace, -1, 1) * 0.04).toFixed(4)})`;
      }
      // A window's reflection goes over the glass while the wheel turns.
      const between = place < 0 ? 0 : place - Math.floor(place);
      sheen.style.opacity = `${Math.sin(Math.PI * between)}`;
      sheen.style.transform = `translate3d(${mix(-120, 120, between)}%, 0, 0)`;

      if (dial && turn && light && line) {
        dial.style.transform = `translate3d(0, ${mix(beside ? 14 : 52, 0, into)}%, 0) scale(${beside ? mix(0.9, 1, into) * (1 - out * 0.05) : 1})`;
        turn(place, -(1 - into) * 2.5 * DEGREES);
        light.style.opacity = `${Math.min(1, (at + 0.7) * 3) * (1 - out)}`;
        light.style.transform = `rotate(${at * 200}deg)`;
        line.style.transform = `scaleY(${ease(-0.3, 0, at)})`;
        for (const key of keys) key.style.opacity = `${ease(-0.2, 0.05, at)}`;
      }
      const now = Math.round(clamp(place, 0, last));
      if (now !== aim) arrive((aim = now));
    },
  });

  return {
    stop: () => {
      stop();
      for (const el of [frame, title, stone, glow, shade, sheen, dial, light, line, ...keys, ...prints, ...moves]) el?.removeAttribute("style");
    },
    go: (index) => {
      inHand = false;
      const mark = document.getElementById(`ed-photo-${index}`);
      // The app's own Lenis takes the page there where it runs (it follows links on the page); in a preview's box the page is simply put there.
      if (!mark || scroller(reel) || !document.documentElement.classList.contains("lenis")) return cue(reel, stage, restOf(index, count));
      const link = document.createElement("a");
      link.href = `#${mark.id}`;
      link.hidden = true;
      link.addEventListener("click", (e) => e.preventDefault());
      document.body.append(link);
      link.click();
      link.remove();
    },
    drag: (place) => { inHand = true; cue(reel, stage, momentOf(place)); },
  };
}
