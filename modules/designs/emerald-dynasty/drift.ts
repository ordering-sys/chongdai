import { clamp, mix } from "./film";

/** A petal's way through a scene: from and to as shares of its width and height, between two moments (in screens of scroll), its turn in degrees and how much nearer it comes. */
const WAYS = [
  { x: [-0.08, 0.3], y: [0.16, 1.08], at: [0.02, 1.05], turn: 230, near: 1.5 },
  { x: [0.7, 1.1], y: [-0.1, 0.72], at: [0.1, 0.85], turn: -200, near: 1.9 },
  { x: [1.06, 0.6], y: [0.3, 1.1], at: [0.3, 1.45], turn: 310, near: 1.3 },
];

/** Petals on the air between the camera and a scene (`Drift` in ./Courtyard). Each moment has its own picture, so they fly back up as the guest scrolls up. */
export function drift(stage: HTMLElement) {
  const petals = [...stage.querySelectorAll<HTMLElement>(".ed-drift")];
  let wide = 0, high = 0;
  return {
    petals,
    measure: () => { wide = stage.offsetWidth; high = stage.offsetHeight; },
    draw: (at: number) => petals.forEach((petal, i) => {
      const w = WAYS[i % WAYS.length], t = clamp((at - w.at[0]) / (w.at[1] - w.at[0])), seen = t > 0 && t < 1;
      petal.style.opacity = seen ? "1" : "0";
      if (!seen) return;
      const sway = Math.sin(t * 7 + i * 2);
      petal.style.transform = `translate3d(${mix(w.x[0], w.x[1], t) * wide + sway * 22}px, ${mix(w.y[0], w.y[1], t) * high}px, 0) rotate(${w.turn * t + sway * 16}deg) rotateX(${sway * 48}deg) scale(${mix(1, w.near, t)})`;
    }),
  };
}
