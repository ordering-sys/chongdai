import { clamp, reading, zoomOf } from "./film";

/**
 * One stretch of the red thread. The thread is a single line down the whole invitation; each
 * section draws its own part of it, and the parts meet at the sections' edges. A piece is
 * drawn while the guest's reading line goes from `from` to `to` (pixels from the section's
 * top), so a loop round the date can take its time while the line hardly goes down.
 */
export type Piece = { d: string; from: number; to: number };

/** Where on the screen the end of the thread is, as a share of its height. */
const READ = 0.64;
/** How long the amber glint at the thread's end is. */
const GLINT = 46;

type Options = {
  /** The line's pieces for a section of this size, or null for none. */
  build: (width: number, height: number) => Piece[] | null;
  /** Called when sizes may have changed, before the next drawing. */
  onMeasure?: () => void;
  /** Called with the reading line's place whenever the thread is drawn. */
  onDraw?: (y: number) => void;
  /** No film: the whole thread is there, and only follows the section's size. */
  still?: boolean;
};

export function drawThread(svg: SVGSVGElement, host: HTMLElement, { build, onMeasure, onDraw, still }: Options) {
  const lines = [...svg.querySelectorAll<SVGPathElement>("path[data-line]")], glint = svg.querySelector<SVGPathElement>("path[data-glint]")!;
  let pieces: (Piece & { long: number })[] = [], total = 0;

  const measure = () => {
    const probe = document.createElementNS("http://www.w3.org/2000/svg", "path");
    let whole = "", last = "";
    // Every piece starts where the one before it ended, so its own length can be read off the growing line.
    let before = 0;
    pieces = (build(host.offsetWidth, host.offsetHeight) ?? []).map((p) => {
      whole += (last ? " " : "") + p.d;
      last = p.d;
      probe.setAttribute("d", whole);
      const now = probe.getTotalLength(), long = now - before;
      before = now;
      return { ...p, long };
    });
    total = before;
    for (const l of [...lines, glint]) l.setAttribute("d", whole);
    for (const l of lines) l.style.strokeDasharray = still ? "" : `${total} ${total}`;
    glint.style.strokeDasharray = `${GLINT} ${total + GLINT}`;
    onMeasure?.();
  };
  const draw = (y: number) => {
    let done = 0;
    for (const p of pieces) done += p.long * clamp((y - p.from) / (p.to - p.from || 1));
    for (const l of lines) l.style.strokeDashoffset = `${total - done}`;
    glint.style.strokeDashoffset = `${GLINT - done}`;
    glint.style.opacity = done < 2 || done > total - 2 ? "0" : "1";
    onDraw?.(y);
  };

  if (still) {
    const sizes = new ResizeObserver(measure);
    sizes.observe(host);
    glint.style.opacity = "0";
    return () => sizes.disconnect();
  }
  const stop = reading(host, READ, { measure, draw, lag: 140 });
  return () => { stop(); for (const l of [...lines, glint]) l.removeAttribute("style"); };
}

/** The middle of `el`, in the pixels of the section `host` it stands in, whatever films are moving it. */
export function middleOf(el: HTMLElement, host: HTMLElement) {
  const a = el.getBoundingClientRect(), b = host.getBoundingClientRect(), zoom = zoomOf(host);
  return { x: (a.left + a.width / 2 - b.left) / zoom, y: (a.top + a.height / 2 - b.top) / zoom, r: a.width / 2 / zoom };
}

/**
 * How far the thread's own margin is from the left (or right) edge of a section: close to the
 * edge of a phone, out in the free paper beside the column on a wide screen.
 */
export const margin = (wide: boolean) => (wide ? -46 : 13);
