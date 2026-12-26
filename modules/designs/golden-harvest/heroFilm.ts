import { drift } from "./drift";
import { clamp, ease, held, mix } from "./film";

/** When the rice is shut across the view, and when it has gone by (in screens of scroll). The scene itself lasts for `--len` of `.gh-first` in scene.css: a little longer than BY. */
const SHUT = 0.86, BY = 1.42;

/** What the page does when the portrait has gone, and when the guest is back at it. */
export type Trip = { away: () => void; home: () => void };

/** Where each head of rice hangs once the curtain is shut, from the middle outwards (shares of its own width), how much nearer it comes, and when it sets off and parts. */
const HEADS = [
  { x: 0.1, near: 1.12, from: 0.34, part: 0.98 },
  { x: 0.52, near: 1.3, from: 0.4, part: 0.94 },
  { x: 1.02, near: 1.15, from: 0.36, part: 0.92 },
  { x: 1.55, near: 1.26, from: 0.42, part: 0.9 },
];

/**
 * The walk through the rice. The camera leaves the shade: the roof and the frame go by
 * overhead while it sinks to the height of the grain, so that the rows rise before it. Heavy
 * heads come in from both sides, close to the lens, each side bringing its half of the letter's
 * paper behind it. They meet in the middle, and part again; what is left is the paper, with
 * the letter coming up on it. Backwards the rice closes over the paper and opens on the
 * shelter, with the frame hanging where it was. Returns how to stop it.
 */
export function heroFilm(reel: HTMLElement, stage: HTMLElement, trip: Trip) {
  const part = (name: string) => stage.querySelector<HTMLElement>(name)!;
  const far = part(".gh-far"), hang = part(".gh-hang"), roof = part(".gh-roof"), near = part(".gh-near"), words = part(".gh-words"), curtain = part(".gh-curtain"), flower = part(".gh-flower");
  const rows = [...stage.querySelectorAll<HTMLElement>(".gh-row")];
  const sides = (["left", "right"] as const).map((side) => ({
    way: side === "left" ? -1 : 1,
    half: stage.querySelector<HTMLElement>(`.gh-half[data-side="${side}"]`)!,
    heads: [...stage.querySelectorAll<HTMLElement>(`.gh-heads[data-side="${side}"]`)],
  }));
  const petals = drift(stage);
  let wide = 0, high = 0, head = 0, gone = false;

  const stop = held(reel, stage, {
    measure: () => {
      wide = stage.offsetWidth; high = stage.offsetHeight;
      head = sides[0].heads[0].offsetWidth;
      far.style.transformOrigin = `50% ${part(".gh-at").offsetTop}px`;
      petals.measure();
    },
    draw: (at) => {
      const covered = at > SHUT, out = clamp(at / 0.7), walk = out * out * (3 - 2 * out);
      // Everything behind the paper rests while it can't be seen.
      for (const el of [far, hang, roof, near, words]) el.style.visibility = covered ? "hidden" : "";
      if (!covered) {
        far.style.transform = `scale(${mix(1, 1.09, walk).toFixed(4)})`;
        roof.style.transform = `translate3d(0, ${-ease(0.02, 0.56, at) * 0.34 * high}px, 0) scale(${mix(1, 1.35, walk).toFixed(4)})`;
        hang.style.transform = `translate3d(0, ${-ease(0.06, 0.72, at) * 0.74 * high}px, 0) scale(${mix(1, 1.42, walk).toFixed(4)})`;
        // The sunflower goes on following the sun, eight degrees at most.
        flower.style.transform = `rotate(${(clamp(at / 0.6) * 8).toFixed(2)}deg)`;
        words.style.opacity = `${1 - ease(0.05, 0.3, at)}`;
        words.style.transform = `translate3d(0, ${-walk * 40}px, 0)`;
        rows.forEach((row, i) => {
          const up = ease(0.04 + i * 0.03, 0.8, at) * (0.2 + i * 0.13);
          row.style.transform = `translate3d(${(i % 2 ? 1 : -1) * walk * (i + 1) * 0.02 * wide}px, ${-up * high}px, 0) scale(${mix(1, 1.22 + i * 0.2, walk).toFixed(4)})`;
        });
      }
      // Its paper stays behind the letter to the end, however long the letter is.
      curtain.style.visibility = at > 0.3 ? "visible" : "hidden";
      for (const { way, half, heads } of sides) {
        const shut = ease(0.36, SHUT, at);
        half.style.transform = `translate3d(${way * (1 - shut) * (wide / 2 + head * 0.7)}px, 0, 0)`;
        heads.forEach((h, i) => {
          const w = HEADS[i], come = ease(w.from, SHUT - 0.02, at), leave = ease(w.part, BY - i * 0.04, at);
          const seen = come > 0 && leave < 1;
          h.style.visibility = seen ? "" : "hidden";
          if (!seen) return;
          const x = way * (w.x * head + (1 - come) * (wide / 2 + head * 0.7) + leave * (wide / 2 + head * (1.1 + i * 0.1)));
          // They nod as they are pushed aside, from the foot of the stalk.
          h.style.transform = `translate3d(${x}px, ${(1 - come) * 40 + leave * high * 0.06}px, 0) rotate(${way * ((1 - come) * 9 + leave * 13 - 2)}deg) scale(${mix(1, w.near, come + leave * 0.6).toFixed(4)})`;
        });
      }
      petals.draw(at);
      if (!gone && at > 0.74) { gone = true; trip.away(); }
      else if (gone && at < 0.02) { gone = false; trip.home(); }
    },
    // Carried past the whole scene at once (a tab, End): it is just as far away.
    leave: () => { if (!gone && reel.getBoundingClientRect().bottom < 1) { gone = true; trip.away(); } },
  });
  return () => { stop(); for (const el of [far, hang, roof, near, words, curtain, flower, ...rows, ...sides.flatMap((s) => [s.half, ...s.heads]), ...petals.petals]) el.removeAttribute("style"); };
}
