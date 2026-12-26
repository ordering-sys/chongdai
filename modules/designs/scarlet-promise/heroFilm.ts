import { clamp, ease, held, mix } from "./film";

/** How long the first scene plays, in screens of scroll, before the letter comes up over it: `--len` of `.sp-first` in scene.css, and the letter's own way up. */
const RUN = 0.95, COVERED = RUN + 1;

/** What the page does when the first scene has gone, and when the guest is back at it. */
export type Trip = { away: () => void; home: () => void };

/**
 * The first scene's film: the guest walks through the gate. The scroll grows until its painting
 * is all there is; the wall and its rim go by past the edges of the screen, the garden far
 * behind hardly moves, and a carnation passes close to the eye. The couple's portrait stays
 * exactly where it is. Then a red cord comes down from the ring round it, to the paper that
 * rises from below. Backwards the cord draws up and the gate puts itself together again round
 * the still portrait. Returns how to stop it.
 */
export function heroFilm(reel: HTMLElement, stage: HTMLElement, trip: Trip) {
  const part = (name: string) => stage.querySelector<HTMLElement>(name)!;
  const zoom = part(".sp-zoom"), painting = part(".sp-painting"), wall = part(".sp-wall"), garden = part(".sp-garden"), words = part(".sp-words"), bloom = part(".sp-bloom"), near = part(".sp-near"), drop = part(".sp-drop"), shade = part(".sp-shade"), ring = part(".sp-ring"), portrait = part(".sp-portrait");
  /** How much larger the scroll, and the wall inside it, are when the guest is through. */
  let cloth = 2, gate = 2, high = 1, out = 0;
  let gone = false;

  const stop = held(reel, stage, {
    measure: () => {
      const w = stage.offsetWidth, h = stage.offsetHeight, d = portrait.offsetWidth, y = portrait.offsetTop + portrait.offsetHeight / 2;
      high = h;
      // How far the branch has to go to be out of the picture, in its own widths.
      out = ((w - bloom.offsetLeft) / bloom.offsetWidth) * 100 + 34;
      cloth = Math.max(1.85, (w / painting.offsetWidth) * 1.04, ((h - y) / Math.max(1, painting.offsetHeight - y)) * 1.03);
      const past = (Math.hypot(w / 2, Math.max(y, h - y)) * 2 * 1.05) / d;
      gate = Math.max(1.4, past / cloth);
      zoom.style.transformOrigin = `50% ${y}px`;
    },
    draw: (at) => {
      const go = ease(0, 1.25, at) * 0.72 + clamp(at / 1.25) * 0.28, through = ease(0.12, 1.3, at) * 0.8 + clamp((at - 0.05) / 1.25) * 0.2;
      const one = mix(1, cloth, go), two = mix(1, gate, through);
      zoom.style.transform = `scale(${one.toFixed(4)})`;
      wall.style.transform = `scale(${two.toFixed(4)})`;
      garden.style.transform = `scale(${(mix(1, 1.2, clamp(at / COVERED)) / one).toFixed(4)})`;
      words.style.opacity = `${1 - ease(0.42, 0.8, at)}`;
      ring.style.opacity = `${ease(0.12, 0.5, at)}`;
      // The branch beside the gate goes with the wall; the bloom near the eye goes by much faster.
      const off = ease(0, 1.05, at);
      bloom.style.transform = `translate3d(${off * out}%, ${off * 60}%, 0) scale(${1 + off * 0.9})`;
      const by = clamp((at - 0.16) / 1.3);
      near.style.opacity = by > 0 && by < 1 ? `${ease(0, 0.12, by)}` : "0";
      near.style.transform = `translate3d(${mix(-70, -34, by)}%, ${mix(high * 1.02, high * -0.62, by)}px, 0) scale(${mix(0.8, 1.5, by)}) rotate(${mix(-8, 14, by)}deg)`;
      // The cord comes down only when the scroll's own has left the screen.
      drop.style.clipPath = `inset(0 0 ${(1 - ease(0.62, 1.1, at)) * 100}% 0)`;
      shade.style.opacity = `${ease(RUN, COVERED, at) * 0.5}`;

      if (!gone && at > COVERED - 0.02) { gone = true; trip.away(); }
      else if (gone && at < 0.16) { gone = false; trip.home(); }
    },
    // Carried past the whole scene at once (a tab, End): it is just as far away.
    leave: () => { if (!gone && reel.getBoundingClientRect().bottom < 1) { gone = true; trip.away(); } },
  });
  return () => { stop(); for (const el of [zoom, wall, garden, words, bloom, near, drop, shade, ring]) el.removeAttribute("style"); };
}
