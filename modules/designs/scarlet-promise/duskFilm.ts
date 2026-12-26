import { ease, held } from "./film";

/**
 * The closing's film: evening comes over the first screen's wall. It begins as the gate comes
 * up from below, so the light is already going when the page stops at it; then one lantern
 * warms, and a petal has come down on the stone. Backwards the flame sinks and the daylight
 * comes back. The words stand still in the gate the whole time. `--len` of `.sp-closing` in
 * scene.css is how long it is held. Returns how to stop it.
 */
export function duskFilm(reel: HTMLElement, stage: HTMLElement) {
  const all = (name: string) => [...stage.querySelectorAll<HTMLElement>(name)], part = (name: string) => all(name)[0];
  const evening = all('[data-time="dusk"]'), lit = part(".sp-lantern-on"), glow = part(".sp-lantern-glow"), warm = part(".sp-lamplight"), petal = part(".sp-last-petal"), cords = [...stage.querySelectorAll<SVGPathElement>(".sp-hanging [data-draw]")], tail = part(".sp-lantern-tail");
  const stop = held(reel, stage, {
    lag: 150,
    draw: (at) => {
      const night = ease(-0.5, 0.34, at), flame = ease(0.04, 0.5, at);
      for (const e of evening) e.style.opacity = `${night}`;
      lit.style.opacity = glow.style.opacity = `${flame}`;
      warm.style.opacity = `${flame}`;
      const down = ease(-0.9, -0.42, at);
      for (const c of cords) c.style.strokeDashoffset = `${1 - down}`;
      tail.style.clipPath = `inset(0 -40% ${(1 - ease(-0.34, 0.02, at)) * 100}%)`;
      const fall = ease(0.16, 0.56, at);
      petal.style.opacity = `${ease(0.16, 0.24, at)}`;
      petal.style.transform = `translate3d(${(1 - fall) * 46}px, ${(1 - fall) * -230}px, 0) rotate(${(1 - fall) * 96}deg)`;
    },
  });
  return () => { stop(); for (const e of [...evening, lit, glow, warm, petal, tail, ...cords]) e.removeAttribute("style"); };
}
