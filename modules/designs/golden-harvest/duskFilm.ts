import { drift } from "./drift";
import { clamp, ease, held, mix } from "./film";

/** How long the sunset takes once the scene is clear, in screens of scroll: `--len` of `.gh-closing` in theme.css. */
const DUSK = 1.35;

/**
 * "The Last Sheaf". The reply's paper goes up and shows the field from its far side (`at`
 * counts from when the scene is clear). The sun goes down behind the shelter; the two stalks
 * that crossed on the portrait's frame come together in front, one turn of fibre closes round
 * them and the sunflower is laid across it. What is left of the light is a warm line on the
 * horizon. Backwards the sheaf comes undone and the sun rises. Returns how to stop it.
 */
export function duskFilm(reel: HTMLElement, stage: HTMLElement) {
  const part = (name: string) => stage.querySelector<HTMLElement>(name)!;
  const sun = part(".gh-low-sun"), glow = part(".gh-low-glow"), dusk = part(".gh-sky-dusk"), dim = part(".gh-dim"), line = part(".gh-line"), glint = part(".gh-low-glint"), back = part(".gh-back"), cloud = part(".gh-cloud");
  const right = part(".gh-tie-a"), left = part(".gh-tie-c"), bind = part(".gh-bind"), wrap = bind.firstElementChild as HTMLElement, flower = part(".gh-tie-flower"), words = part(".gh-thanks-words");
  const petals = drift(stage);
  let wide = 0, high = 0, sheaf = 0;
  const stop = held(reel, stage, {
    measure: () => { wide = stage.offsetWidth; high = stage.offsetHeight; sheaf = part(".gh-sheaf").offsetWidth; back.style.transformOrigin = `50% ${part(".gh-low").offsetTop}px`; petals.measure(); },
    draw: (since) => {
      const at = since - 1, down = clamp((at + 0.75) / (DUSK * 0.72 + 0.75));
      sun.style.transform = `translate3d(0, ${(down * down * 0.4 + down * 0.6) * high * 0.235}px, 0)`;
      glow.style.transform = `translate3d(0, ${down * high * 0.16}px, 0)`;
      glow.style.opacity = `${1 - ease(0.2, DUSK, at) * 0.72}`;
      dusk.style.opacity = `${ease(-0.1, DUSK * 0.9, at)}`;
      dim.style.opacity = `${ease(0, DUSK, at) * 0.9}`;
      line.style.opacity = `${ease(0.3, DUSK * 0.95, at)}`;
      glint.style.opacity = `${1 - ease(0.1, DUSK * 0.72, at)}`;
      cloud.style.transform = `translate3d(${mix(-0.03, 0.03, clamp((at + 1) / (DUSK + 1))) * wide}px, 0, 0)`;
      back.style.transform = `scale(${mix(1.06, 1, Math.sin(clamp((at + 1) / (DUSK + 1)) * Math.PI * 0.5)).toFixed(4)})`;
      const meet = ease(-0.2, 0.62, at), tie = ease(0.58, 0.86, at), lay = ease(0.8, 1.14, at);
      right.style.transform = `translate3d(${(1 - meet) * sheaf * 0.42}px, ${(1 - meet) * sheaf * 0.1}px, 0) rotate(${((1 - meet) * 24).toFixed(2)}deg)`;
      left.style.transform = `translate3d(${(meet - 1) * sheaf * 0.42}px, ${(1 - meet) * sheaf * 0.12}px, 0) rotate(${((1 - meet) * -26).toFixed(2)}deg)`;
      // The fibre comes round from the left.
      bind.style.transform = `translate3d(${(tie - 1) * 100}%, 0, 0)`;
      wrap.style.transform = `translate3d(${(1 - tie) * 100}%, 0, 0)`;
      flower.style.opacity = `${clamp(lay * 4)}`;
      flower.style.transform = `translate3d(${(1 - lay) * 26}px, ${(1 - lay) * -84}px, 0) rotate(${((1 - lay) * -16).toFixed(2)}deg)`;
      const read = ease(-0.12, 0.5, at);
      words.style.opacity = `${read}`;
      words.style.transform = `translate3d(0, ${(1 - read) * 28}px, 0)`;
      petals.draw(at + 0.2);
    },
  });
  return () => { stop(); for (const el of [sun, glow, dusk, dim, line, glint, cloud, back, left, right, bind, wrap, flower, words, ...petals.petals]) el.removeAttribute("style"); };
}
