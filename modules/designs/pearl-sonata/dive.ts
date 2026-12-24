import { clamp, ease, held, mix } from "./film";
import { LAST, type Light } from "./light";

/** The way down, in screens of scroll. The letter sets off a little before its end (`--len` of `.ps-first` in case.css), so the paper is never an empty screen. */
const END = 1.12;
/** How much of the paper's oval is solid before it melts into the rim's shade: `.ps-paper` in case.css. */
const SOLID = 0.72;
/** Heights over the case's rim, in units. The camera starts 14 above it; the pendant's own picture was taken 2.6 above the pendant. */
const EYE = 14, PENDANT = { y: 1.815, z: -0.36, wide: 0.179, high: 0.239 };
const TABLE = -0.74, CASE = -0.25, LID = 0.2;
/** The petals nearer than the case: where they lie (units from the middle), how high, and how they are turned. */
const PETALS = [{ x: -1.7, y: 2.6, z: 7.4, turn: 24 }, { x: 1.75, y: 1.1, z: 9.2, turn: -130 }];
/** The macro pictures' sizes in units. */
const TALL = [0.8, 1.74], WIDE = [2.9, 1.88];

/**
 * The first scene's film: one camera move from over the case down to the little oval pendant,
 * whose cover swings open, and through its rim into the ivory the letter is written on. Every layer is moved as its
 * own height above the table asks, so the lid, the camellia and the petals go by faster than
 * the satin. The light on the strand runs ahead of the camera and shows where it is going.
 * Scrolling up plays it backwards.
 *
 * `away`: the case is out of sight. `home`: the guest is back at the top after it was.
 * Returns how to stop it.
 */
export function dive(reel: HTMLElement, stage: HTMLElement, { light, away, home }: { light: Light | null; away: (gone: boolean) => void; home: (here: boolean) => void }) {
  const get = <T extends Element = HTMLElement>(q: string) => stage.querySelector<T & HTMLElement>(q)!;
  const camera = get(".ps-camera"), table = get(".ps-table"), box = get(".ps-case"), front = get(".ps-front"), words = get(".ps-words"), tag = stage.querySelector<HTMLElement>(".ps-tag");
  const close = get(".ps-close"), cover = get<HTMLImageElement>(".ps-cover > img"), paper = get(".ps-paper"), petals = [...stage.querySelectorAll<HTMLElement>(".ps-near")];
  let u = 100, w = 390, h = 844, cy = 340, ox = 0, macro = 540, full = 4, gone = false, armed = false, home_ = false;

  const measure = () => {
    w = stage.clientWidth;
    h = stage.clientHeight;
    u = get(".ps-tray").offsetWidth / 5 || u;
    cy = box.offsetTop;
    ox = box.offsetLeft - w / 2;
    const broad = w > h * 0.62, [mw, mh] = broad ? WIDE : TALL;
    // Just near enough for the macro picture to fill the stage.
    macro = Math.max((EYE * u) / 2.6, w / mw, h / mh) * 1.05;
    const img = get<HTMLImageElement>(".ps-macro");
    img.style.width = `${mw * macro}px`;
    img.style.height = `${mh * macro}px`;
    img.parentElement!.toggleAttribute("data-broad", broad);
    const c = cover.parentElement!;
    c.style.cssText = `width:${0.56 * macro}px;height:${0.7 * macro}px;left:${-0.28 * macro}px;top:${-0.35 * macro}px`;
    get(".ps-close-clasp").style.cssText = `width:${0.746 * macro}px;height:${0.642 * macro}px;left:${-0.373 * macro}px;top:${0.42 * macro}px`;
    // Near enough for the paper (it is solid over SOLID of its width) to fill the stage, corners and all.
    const a = PENDANT.wide * macro, b = PENDANT.high * macro;
    full = (Math.hypot(w / 2 / a, h / 2 / b) * 1.05) / SOLID;
    paper.style.cssText = `width:${2 * a}px;height:${2 * b}px;margin:${-b}px 0 0 ${-a}px`;
    for (const el of [table, box, front]) el.style.transformOrigin = el === table ? `${w / 2 + ox - table.offsetLeft}px ${cy - table.offsetTop}px` : "0 0";
  };

  /** The letter comes out of the paper: it is there as soon as the paper is. */
  const letter = reel.querySelector<HTMLElement>(".ps-sheet");
  const show = (el: HTMLElement, opacity: number) => {
    el.style.opacity = opacity >= 1 ? "" : `${opacity}`;
    el.style.visibility = opacity <= 0.004 ? "hidden" : "visible";
  };

  const draw = (at: number) => {
    // Out of sight only once the letter's paper has covered it all.
    const hidden = at > END - 0.03;
    if (hidden !== gone) away((gone = hidden));
    if (hidden) armed = true;
    if (armed && at < 0.06) { armed = false; home_ = true; home(true); }
    else if (home_ && at > 0.14) { home_ = false; home(false); }

    const go = ease(0, 0.84, at), arrive = ease(0, 0.6, at);
    // Down: every step brings the camera nearer by the same share of what is left.
    const low = PENDANT.z + (EYE * u) / macro;
    const eye = PENDANT.z + (EYE - PENDANT.z) * ((low - PENDANT.z) / (EYE - PENDANT.z)) ** go;
    const lift = (h / 2 - cy) * go, side = -ox * go;
    // Across: the pendant comes to the middle of the screen a little before the camera is down.
    const off = PENDANT.y * u * (1 - arrive), pan = PENDANT.y - (off * (eye - PENDANT.z)) / ((EYE - PENDANT.z) * u);
    const place = (el: HTMLElement, z: number, x = 0, y = 0, rest = "") => {
      const near = (EYE - z) / (eye - z), slide = lift - (pan * u * EYE) / (eye - z);
      el.style.transform = `translate3d(${side + x * near}px, ${slide + y * near}px, 0) scale(${near})${rest}`;
      return near;
    };
    camera.style.rotate = `${-6 * Math.sin(Math.PI * clamp(at / 0.74)) ** 1.4}deg`;
    place(table, TABLE);
    place(box, CASE);
    show(front, place(front, LID) > 3.4 ? 0 : 1);

    PETALS.forEach((p, i) => {
      const el = petals[i];
      if (!el) return;
      const room = eye - p.z, seen = ease(0.03, 0.12, at) * clamp((room - 0.5) / 1.4);
      show(el, seen * 0.92);
      if (seen > 0) {
        const near = (EYE - p.z) / room;
        el.style.transform = `translate(-50%, -50%) translate3d(${ox + side + p.x * u * near}px, ${cy - h / 2 + lift - (pan * u * EYE) / room + p.y * u * near}px, 0) scale(${near * 0.9}) rotate(${p.turn + at * 60}deg)`;
      }
    });

    const near = (EYE * u) / (eye - PENDANT.z) / macro, y = cy - h / 2 + lift + off;
    const seen = ease(0.5, 0.7, at);
    // The cover opens on its hinge; then on through the rim, which passes on every side.
    const into = near * full ** ease(0.76, END + 0.02, at);
    close.style.transform = paper.style.transform = `translate3d(${ox + side}px, ${y}px, 0) scale(${into})`;
    show(close, at > END - 0.01 ? 0 : seen);
    cover.style.transform = `rotateY(${-128 * ease(0.68, 0.94, at)}deg)`;
    show(paper, ease(0.8, 0.98, at));

    if (letter) letter.style.opacity = at >= END ? "" : `${ease(0.98, END, at)}`;

    const quiet = 1 - ease(0.02, 0.26, at);
    show(words, quiet);
    words.style.transform = `translate3d(0, ${-(1 - quiet) * 40}px, 0)`;
    if (tag) show(tag, quiet);
    light?.at(mix(3, LAST, clamp((at - 0.05) / 0.5)), ease(0.05, 0.16, at) * (1 - ease(0.56, 0.68, at)));
  };

  // Scrolled right past (a tap on the bar, End): it was out of sight then too.
  const stop = held(reel, stage, { measure, draw, leave: () => { armed = true; if (letter) letter.style.opacity = ""; if (!gone) away((gone = true)); } });
  return () => {
    stop();
    light?.stop();
    stage.style.top = camera.style.rotate = "";
    if (letter) letter.style.opacity = "";
    for (const el of [table, box, front, words, tag, close, cover, paper, ...petals]) if (el) for (const p of ["transform", "opacity", "visibility", "transform-origin"]) el.style.removeProperty(p);
  };
}
