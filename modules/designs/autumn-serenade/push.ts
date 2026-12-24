import { ease, held } from "./film";

/** How long the camera takes, in screens; one more passes while the letter comes up over it. Together they are `--len` of `.as-first-scene` in opening.css. */
const PUSH = 0.78;

/**
 * The first camera move: from the room to the couple. It goes in until their photograph is as
 * wide as a phone's screen (or as tall as a computer's), and the frame, the piano and the wall
 * grow by what their distance asks: the wall least, the strip of music in front of them most.
 * Scrolling up walks back out. Returns how to stop it.
 */
export function pushIn(reel: HTMLElement, stage: HTMLElement, { home }: { home: () => void }) {
  const get = (q: string) => stage.querySelector<HTMLElement>(q)!;
  const portrait = get(".as-portrait"), glass = get(".as-aperture"), wall = get(".as-wall"), table = get(".as-table"), strip = get(".as-strip"), dim = get(".as-dim");
  let cx = 0, cy = 0, foot = 0, line = 0, grow = 1.6, tx = 0, ty = 0, sy = 0, fall = 0, armed = false;

  const measure = () => {
    const first = get(".as-first"), w = stage.clientWidth;
    const bar = parseFloat(getComputedStyle(stage).getPropertyValue("--step")) || 0, h = first.offsetHeight - bar;
    // Places without any transform: offsets, not boxes.
    cx = first.offsetLeft + portrait.offsetLeft + portrait.offsetWidth / 2;
    cy = portrait.offsetTop + portrait.offsetHeight / 2;
    foot = portrait.offsetTop + portrait.offsetHeight;
    line = table.offsetTop;
    sy = strip.offsetTop + strip.offsetHeight / 2;
    // It is nearer than the frame, so it leaves by the foot of the screen first.
    fall = h - strip.offsetTop;
    grow = Math.max(1.12, Math.min((w * 1.01) / glass.offsetWidth, (h * 0.96) / glass.offsetHeight));
    tx = w / 2 - cx;
    ty = h / 2 - cy;
  };

  const draw = (at: number) => {
    const go = ease(-0.02, PUSH, at), near = grow ** go;
    // On into the picture, slowly, while the letter covers it.
    const on = 1 + 0.05 * ease(PUSH, 1 + PUSH, at), z = near * on, y = ty * go;
    portrait.style.transform = go ? `translate3d(${tx * go}px, ${y}px, 0) scale(${z})` : "";
    // The piano stays under the frame's foot, and the wall on the piano's far edge.
    const edge = cy + y + (foot - cy) * z - (foot - line) * z - line;
    table.style.transform = `translate3d(0, ${edge}px, 0) scale(${z ** 0.86})`;
    wall.style.transform = `translate3d(0, ${edge}px, 0) scale(${z ** 0.42})`;
    const past = z ** 1.35, gone = ease(0.2, 0.46, at);
    strip.style.transform = go ? `translate3d(0, ${(sy - cy) * (past - 1) + y + fall * ease(0, 0.5, at)}px, 0) scale(${past})` : "";
    strip.style.opacity = gone ? `${1 - gone}` : "";
    strip.style.visibility = gone > 0.995 ? "hidden" : "";
    dim.style.opacity = `${0.5 * ease(PUSH, 1 + PUSH, at)}`;
    if (at > 0.5) armed = true;
    else if (armed && at < 0.05) { armed = false; home(); }
  };

  const stop = held(reel, stage, { measure, draw, content: get(".as-first"), leave: () => { armed = true; } });
  return () => {
    stop();
    stage.style.top = "";
    for (const el of [portrait, wall, table, strip, dim]) for (const p of ["transform", "opacity", "visibility"]) el.style.removeProperty(p);
  };
}
