import { weaveCloth, type ClothState } from "./cloth";
import { clamp, ease, held, mix } from "./film";
import { spend } from "./trip";

/** When the water has closed over the camera, and when the cloth lies ready as the letter's border (in screens of scroll). `--len` of `.nn-first` in scene.css is LAID. */
const UNDER = 0.92, LAID = 2.3;
/** When the two figures have come, when the cloth leaves them, and when they are gone. */
const THERE = 1.1, LEAVES = 1.5, GONE = 1.86;

/** Where the cloth is held, as shares of each figure's own box: across her breast, on her shoulder, and in his hand. */
const BREAST = [0.52, 0.425], SHOULDER = [0.655, 0.328], HAND = [0.05, 0.477];

/** What the page does when the portrait has gone, and when the pearl comes back to it. */
export type Trip = { away: () => void; home: () => void };

type Point = { x: number; y: number };
const bend = (a: Point, b: Point, c: Point, t: number) => ({ x: (1 - t) ** 2 * a.x + 2 * t * (1 - t) * b.x + t * t * c.x, y: (1 - t) ** 2 * a.y + 2 * t * (1 - t) * b.y + t * t * c.y });

/**
 * Through the arch and down into the pool. The camera goes up to the portrait while the water
 * rises over it; under the water stand the two figures of the legend. The gold cloth comes off
 * her shoulder into his hand, sweeps across the whole view, and lies down flat along the foot of
 * it, where the letter comes up with that cloth as its border. Backwards the border comes loose,
 * goes back to them, and the arch rises out of the water. Returns how to stop it.
 */
export function heroFilm(reel: HTMLElement, stage: HTMLElement, trip: Trip) {
  const part = (name: string) => stage.querySelector<HTMLElement>(name)!;
  const far = part(".nn-far"), arch = part(".nn-arch"), pane = part(".nn-pane"), lily = part(".nn-lily"), shade = part(".nn-shade"), words = part(".nn-words");
  const legend = part(".nn-legend"), flood = part(".nn-flood"), edge = part(".nn-flood-edge"), tale = part(".nn-tale"), said = part(".nn-tale-words"), halo = part(".nn-halo"), floor = part(".nn-floor");
  const neak = part('[data-who="neak"]'), thong = part('[data-who="thong"]'), canvas = stage.querySelector<HTMLCanvasElement>(".nn-cloth")!;
  let wide = 0, high = 0, band = 40, ready = 0, now = 0, tall = 0, neakAt = { x: 0, y: 0, w: 0, h: 0 }, thongAt = neakAt;

  const box = (el: HTMLElement) => ({ x: el.offsetLeft + tale.offsetLeft, y: el.offsetTop + tale.offsetTop, w: el.offsetWidth, h: el.offsetHeight });
  const cloth = weaveCloth(canvas, () => { stage.dataset.silk = ""; draw(now); });

  /** How far both figures have gone on to the left by now, and how far each still has to come. */
  const walk = (at: number) => -clamp((at - 0.85) / (GONE - 0.85)) * 0.06 * wide - ease(LEAVES + 0.06, GONE, at) * 0.34 * wide;
  const come = (at: number) => 1 - ease(UNDER - 0.08, THERE, at);

  const silk = (at: number): ClothState | null => {
    if (at < THERE - 0.06 || at > LAID + 0.02) return null;
    const dx = walk(at), late = come(at), out = ease(THERE - 0.06, LEAVES - 0.12, at), sweep = ease(LEAVES, 1.93, at), lie = ease(1.86, LAID - 0.02, at);
    const on = (b: typeof neakAt, [x, y]: number[], off: number) => ({ x: b.x + b.w * x + dx + off, y: b.y + b.h * y });
    const s = on(neakAt, SHOULDER, -late * 0.1 * wide), b = on(neakAt, BREAST, -late * 0.1 * wide), h = on(thongAt, HAND, late * 0.12 * wide);
    // As it goes, the end across her breast is drawn off behind her shoulder, under her face.
    const off = ease(LEAVES - 0.1, LEAVES + 0.14, at), a = { x: mix(b.x, s.x - tall * 0.13, off), y: mix(b.y, s.y + tall * 0.13, off) };
    const sag = { x: mix(s.x, h.x, 0.46), y: Math.max(s.y, h.y) + (h.x - s.x) * 0.3 + tall * 0.05 };
    const phase = at * 9, thin = tall * 0.036, broad = Math.min(high * 0.15, wide * 0.21), slim = wide < 700;
    // For the last steps it comes up together with the letter's own border, so only one is ever seen.
    const rest = Math.max(0, LAID - at) * high * ease(LAID - 0.05, LAID - 0.02, at);
    return {
      out, phase, folds: 1 - lie, laid: ease(0.4, 1, lie), opacity: 1,
      line: (u) => {
        // Between them: over her shoulder, then hanging in one bow to his hand.
        const near = u < 0.16 ? bend(a, { x: mix(a.x, s.x, 0.5), y: mix(a.y, s.y, 0.62) }, s, u / 0.16) : bend(s, sag, h, (u - 0.16) / 0.84);
        const half = thin * (u < 0.16 ? mix(0.5, 0.62, u / 0.16) : mix(0.62, 1.15, Math.sin(((u - 0.16) / 0.84) * Math.PI)) * mix(1, 0.6, ease(0.9, 1, u)));
        // Across the view, on the water's own movement.
        const wave = Math.sin(u * (slim ? 4.6 : 6.6) - at * 5.4), fly = { x: mix(-0.16, 1.16, u) * wide, y: high * (0.46 + wave * 0.12 + (u - 0.5) * 0.16 - (slim ? 0 : 0.03) * Math.sin(u * 15 + at * 7)) };
        const flat = { x: mix(-0.02, 1.02, u) * wide, y: ready + band * 0.5 + rest };
        const x = mix(mix(near.x, fly.x, sweep), flat.x, lie), y = mix(mix(near.y, fly.y, sweep), flat.y, lie);
        return { x, y, half: mix(mix(half, broad * (0.86 + 0.14 * Math.cos(u * 8 - at * 4)), sweep * sweep), band * 0.5, lie) };
      },
    };
  };

  const draw = (at: number) => {
    now = at;
    const under = at > UNDER + 0.02, go = clamp(at / 0.95), walkIn = go * go * (3 - 2 * go);
    // Everything over the water rests while it can't be seen.
    for (const el of [far, arch, lily, shade, words]) el.style.visibility = under ? "hidden" : "";
    if (!under) {
      far.style.transform = `translate3d(0, ${(-walkIn * 0.03 * high).toFixed(1)}px, 0) scale(${mix(1, 1.16, walkIn).toFixed(4)})`;
      arch.style.transform = `scale(${mix(1, 2.15, walkIn).toFixed(4)})`;
      // The portrait lies deeper than its frame.
      pane.style.setProperty("--deep", mix(1.09, 1, walkIn).toFixed(4));
      lily.style.transform = `translate3d(${(-walkIn * 0.42 * wide).toFixed(1)}px, ${(walkIn * 0.24 * high).toFixed(1)}px, 0) scale(${mix(1, 1.9, walkIn).toFixed(4)})`;
      const read = 1 - ease(0.04, 0.32, at);
      words.style.opacity = `${read}`;
      shade.style.opacity = `${read}`;
      words.style.transform = `translate3d(0, ${(walkIn * 60).toFixed(1)}px, 0)`;
    }
    legend.style.visibility = at > 0.16 ? "visible" : "hidden";
    if (at > 0.16) {
      const rise = 1 - ease(0.2, UNDER, at), y = rise * (high + 60);
      flood.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0)`;
      edge.style.transform = `translate3d(${(Math.sin(at * 7) * 22).toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
      edge.style.opacity = rise > 0 ? "1" : "0";
      const dx = walk(at), late = come(at), stay = 1 - ease(LEAVES + 0.1, GONE, at), here = Math.min(1 - late, stay);
      tale.style.opacity = `${here}`;
      neak.style.transform = `translate3d(${(dx - late * 0.1 * wide).toFixed(1)}px, 0, 0)`;
      // She is gone in the light before the cloth sweeps past where her face was.
      neak.style.opacity = `${1 - ease(LEAVES, LEAVES + 0.16, at)}`;
      thong.style.transform = `translate3d(${(dx + late * 0.12 * wide).toFixed(1)}px, 0, 0)`;
      halo.style.transform = `scale(${mix(0.7, 1.1, clamp((at - 0.7) / 0.9)).toFixed(3)})`;
      floor.style.transform = `scaleX(${ease(UNDER - 0.05, THERE + 0.1, at).toFixed(4)})`;
      said.style.opacity = `${Math.min(ease(THERE - 0.02, THERE + 0.16, at), 1 - ease(LEAVES - 0.02, LEAVES + 0.12, at))}`;
      said.style.transform = `translate3d(0, ${((1 - ease(THERE - 0.02, THERE + 0.18, at)) * 24).toFixed(1)}px, 0)`;
    }
    cloth?.draw(silk(at));
    if (at > 0.4) trip.away();
    else if (at < 0.02 && spend(stage)) trip.home();
  };

  const stop = held(reel, stage, {
    measure: () => {
      wide = stage.offsetWidth; high = stage.offsetHeight;
      band = reel.querySelector<HTMLElement>(".nn-band")?.offsetHeight || 40;
      // Where the letter's head comes up to the cloth: just over the tab bar.
      ready = high + parseFloat(getComputedStyle(reel.querySelector(".nn-letter")!).marginTop);
      neakAt = box(neak); thongAt = box(thong); tall = neakAt.h;
      cloth?.size(wide, high);
    },
    draw,
  });
  return () => {
    stop();
    cloth?.stop();
    delete stage.dataset.silk;
    pane.style.removeProperty("--deep");
    for (const el of [far, arch, lily, shade, words, legend, flood, edge, tale, said, halo, floor, neak, thong]) el.removeAttribute("style");
  };
}
