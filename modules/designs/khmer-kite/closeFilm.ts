import { cubic, drawLine, drawTails, fitCanvas, sampled } from "./cotton";
import { clamp, ease, held, mix } from "./film";
import { blow, forceAt, windNow } from "./wind";

/** How long the vine takes, in screens of scroll: `--len` of `.kk-closing` in theme.css. */
const GROWN = 1.35;

/**
 * "One Reel". The camera reaches the grass and looks up a little: the land goes down, and the two
 * kites come into view, far up and small. Their lines come down from left and right and meet on
 * the reel. Then the morning glory climbs the post, tendril first, then leaves, then two blooms.
 * Backwards the vine goes back into the grass. The kites never come down. Returns how to stop it.
 */
export function closeFilm(reel: HTMLElement, stage: HTMLElement, still: boolean) {
  const part = <T extends HTMLElement = HTMLElement>(name: string) => stage.querySelector<T>(name)!;
  const all = <T extends Element = HTMLElement>(name: string) => [...stage.querySelectorAll<T>(name)];
  const land = part(".kk-land"), post = part(".kk-reel-post"), words = part(".kk-thanks-words"), ways = part(".kk-last-ways"), grass = all(".kk-grass"), kites = all(".kk-kite");
  const vines = all<SVGPathElement>(".kk-vine > path"), leaves = all(".kk-vine-leaf"), buds = part(".kk-vine-buds"), blooms = all(".kk-vine-bloom");
  const canvas = part<HTMLCanvasElement>("canvas"), pen = canvas.getContext("2d");
  let w = 1, h = 1, dpr = 1, at = still ? GROWN : 0, boxes = kites.map(() => ({ x: 0, y: 0, w: 1, h: 1 })), hub = { x: 0, y: 0, half: 10 };

  const draw = () => {
    const { t: wind } = windNow(), force = still ? 0.7 : forceAt(wind), up = still ? 1 : ease(-0.65, 0.42, at), sink = (1 - up) * -h * 0.13, grow = still ? 1 : clamp((at - 0.24) / (GROWN - 0.38));
    land.style.transform = `translate3d(0, ${sink.toFixed(1)}px, 0)`;
    post.style.transform = `translate3d(0, ${(sink * 1.25).toFixed(1)}px, 0)`;
    grass.forEach((g, i) => { g.style.transform = `translate3d(0, ${(sink * (i ? 2.1 : 1.6) + (i ? h * 0.02 * (1 - up) : 0)).toFixed(1)}px, 0) skewX(${still ? 0 : (-(Math.sin(wind * 0.9 + i * 1.4) * 1.1 + force * 1.6)).toFixed(3)}deg)`; });
    // First what climbs, a stretch at a time; each leaf opens when the vine has passed it, and the blooms come last.
    vines.forEach((v, i) => { const q = clamp(grow * 1.5 * vines.length - i * 1.02); v.style.strokeDashoffset = `${1 - q}`; v.style.opacity = q > 0 ? "1" : "0"; });
    const open = (el: HTMLElement, from: number, to: number, turn: number) => { const q = ease(from, to, grow); el.style.transform = `rotate(${((1 - q) * turn).toFixed(2)}deg) scale(${mix(0.05, 1, q).toFixed(4)})`; el.style.opacity = `${clamp(q * 3)}`; };
    leaves.forEach((l, i) => open(l, 0.08 + i * 0.12, 0.3 + i * 0.12, i % 2 ? 50 : -50));
    open(buds, 0.6, 0.8, -40); open(blooms[0], 0.62, 0.86, 36); open(blooms[1], 0.74, 1, -36);
    if (!still) {
      const read = ease(-0.45, 0.12, at);
      words.style.opacity = `${read}`; words.style.transform = `translate3d(0, ${((1 - read) * 30).toFixed(1)}px, 0)`;
      ways.style.opacity = `${ease(-0.1, 0.35, at)}`;
    }
    const lift = (1 - up) * -h * 0.26;
    const now = kites.map((k, i) => { const x = still ? 0 : Math.sin(wind * 0.6 + i * 2.2) * 3 * force, y = lift + (still ? 0 : Math.sin(wind * 1.2 + i) * 2 * force); k.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0) rotate(${(7 - i * 3 + (still ? 0 : Math.sin(wind * 0.8 + i))).toFixed(2)}deg)`; return { x: boxes[i].x + boxes[i].w / 2 + x, y: boxes[i].y + y, w: boxes[i].w, h: boxes[i].h }; });
    if (!pen) return;
    pen.setTransform(dpr, 0, 0, dpr, 0, 0);
    pen.clearRect(0, 0, w, h);
    now.forEach((k, i) => {
      drawTails(pen, () => ({ x: k.x - k.h * 0.05, y: k.y + k.h * 0.9 }), { long: k.h * 1.8, apart: k.w * 0.04, broad: k.w * 0.055, lean: 0.26, t: wind + i * 2, force });
      const a = { x: k.x, y: k.y + k.h * 0.43 }, side = i ? 1 : -1, b = { x: hub.x + side * hub.half, y: hub.y + sink * 1.25 }, dx = b.x - a.x, dy = b.y - a.y;
      drawLine(pen, sampled(40, (u) => cubic(a, { x: a.x - dx * (w > 760 ? -0.06 : 0.04), y: a.y + dy * (w > 760 ? 0.62 : 0.86) }, { x: b.x - dx * (w > 760 ? 0.42 : 0.62), y: b.y - dy * (w > 760 ? 0.13 : 0.06) }, b, u)), w > 760 ? 1.9 : 1.6);
    });
  };
  const measure = () => {
    w = stage.offsetWidth; h = stage.offsetHeight; dpr = fitCanvas(canvas, w, h);
    boxes = kites.map((k) => ({ x: k.offsetLeft, y: k.offsetTop, w: k.offsetWidth, h: k.offsetHeight }));
    // Where the cotton is wound: the upper sixth of the picture.
    hub = { x: post.offsetLeft + post.offsetWidth / 2, y: post.offsetTop + post.offsetHeight * 0.075, half: post.offsetWidth * 0.2 };
  };

  const stops: (() => void)[] = [];
  if (still) {
    const look = () => { measure(); draw(); }, sizes = new ResizeObserver(look);
    sizes.observe(stage);
    look();
    stops.push(() => sizes.disconnect());
  } else stops.push(held(reel, stage, { measure, draw: (next) => { at = next; draw(); } }), blow(stage, draw));
  return () => { for (const stop of stops) stop(); for (const el of [land, post, words, ways, buds, ...grass, ...kites, ...leaves, ...blooms, ...vines]) el.removeAttribute("style"); };
}
