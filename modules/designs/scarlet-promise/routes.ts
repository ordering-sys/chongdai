import { margin, middleOf, type Piece } from "./cord";

/**
 * The way the red thread takes through each kind of section. All sections share
 * one middle, so where one part ends the next one begins: `a` is the thread's place on a section's
 * upper edge and `b` on its lower edge, worked out the same way by both neighbours (`crossing`).
 * A section the invitation doesn't have simply isn't there, and its neighbours meet instead.
 */
export type Route = "letter" | "date" | "programme" | "gallery" | "venue" | "reply";

type Way = { host: HTMLElement; w: number; h: number; a: number; b: number; left: number; right: number };

/** The gallery's two rollers, from any section. */
const posts = (host: HTMLElement) => {
  const page = host.closest(".sp-page"), one = page?.querySelector<HTMLElement>(".sp-post-left"), two = page?.querySelector<HTMLElement>(".sp-post-right");
  return one && two ? { one, two } : null;
};

function crossing(host: HTMLElement, before: string | undefined, after: string | undefined, w: number, left: number, right: number) {
  const p = posts(host);
  if (p && after === "gallery") return middleOf(p.one, host).x;
  if (p && before === "gallery") return middleOf(p.two, host).x;
  if (!before || !after) return w / 2;
  return before === "venue" || before === "gallery" ? right : left;
}

/** From one place across to another while going `deep` pixels down. */
const over = (from: number, to: number, y: number, deep: number): Piece => ({ d: `C${from} ${y + deep * 0.55} ${to} ${y + deep * 0.45} ${to} ${y + deep}`, from: y, to: y + deep });
const down = (y0: number, y1: number): Piece => ({ d: `V${Math.max(y0, y1)}`, from: y0, to: Math.max(y0 + 1, y1) });
const start = (x: number): Piece => ({ d: `M${x} 0`, from: 0, to: 1 });

const WAYS: Record<Route, (at: Way) => Piece[]> = {
  /** In at the middle, where the cord hangs down to the paper, and over to the left margin. */
  letter: ({ w, h, b, left }) => [
    { d: `M${w / 2} 0 V24`, from: 0, to: 24 },
    over(w / 2, left, 24, 104),
    down(128, h - 120),
    over(left, b, h - 120, 120),
  ],
  /** Down the margin, once right round the day, and back to the margin. */
  date: ({ host, h, a, b, left }) => {
    const dial = host.querySelector<HTMLElement>(".sp-day");
    if (!dial) return [start(a), over(a, left, 0, 90), down(90, h - 120), over(left, b, h - 120, 120)];
    const m = middleOf(dial, host), r = m.r + 7, side = m.x - r, up = m.y - r, low = m.y + r, first = Math.min(90, up * 0.6);
    return [
      start(a), over(a, left, 0, first), down(first, up),
      { d: `C${left} ${m.y - r * 0.42} ${side} ${m.y - r * 0.52} ${side} ${m.y}`, from: up, to: m.y - r * 0.55 },
      { d: `A${r} ${r} 0 0 0 ${m.x + r} ${m.y} A${r} ${r} 0 0 0 ${side} ${m.y}`, from: m.y - r * 0.55, to: m.y + r * 0.72 },
      { d: `C${side} ${m.y + r * 0.52} ${left} ${m.y + r * 0.42} ${left} ${low}`, from: m.y + r * 0.72, to: low },
      down(low, h - 120), over(left, b, h - 120, 120),
    ];
  },
  /** Through every brass marker, in the host's own order. */
  programme: ({ host, h, a, b, left }) => {
    const marks = [...host.querySelectorAll<HTMLElement>(".sp-marker")].map((m) => middleOf(m, host));
    if (!marks.length) return [start(a), down(1, h - 120), over(a, b, h - 120, 120)];
    const one = marks[0], last = marks[marks.length - 1], turn = Math.max(100, one.y - 120), rest = Math.max(last.y + 20, h - 130);
    return [start(a), over(a, left, 0, 90), down(90, turn), over(left, one.x, turn, one.y - turn), down(one.y, last.y), down(last.y, rest), over(one.x, b, rest, h - rest)];
  },
  /** Tied to the left roller; the painted river carries it across (./Handscroll.tsx), and it leaves from the right one. */
  gallery: ({ host, h, a, b }) => {
    const p = posts(host);
    if (!p) return [];
    const one = middleOf(p.one, host), two = middleOf(p.two, host), half = p.one.offsetHeight / 2;
    return [start(a), down(1, one.y - half + 16), { d: `M${two.x} ${two.y + half - 16}`, from: two.y, to: two.y + 1 }, over(two.x, b, two.y + half - 16, h - two.y - half + 16)];
  },
  venue: ({ h, a, b, right }) => [start(a), over(a, right, 0, 116), down(116, h - 90), over(right, b, h - 90, 90)],
  /** Back to the middle, behind the card, and on down to the lantern. */
  reply: ({ w, h, a, left, right }) => {
    const x = a > w / 2 ? right : left, turn = Math.max(120, h - 210);
    return [start(a), over(a, x, 0, 90), down(90, turn), over(x, w / 2, turn, h - turn)];
  },
};

/** The pieces for the thread in `host`, whose neighbours are found by the parts drawn before and after it. */
export function wayThrough(route: Route, host: HTMLElement, w: number, h: number): Piece[] {
  const wide = window.innerWidth >= 700 && !!document.querySelector('[data-guest-controls="scarlet-promise"]');
  // On a computer the venue and the reply stand in two columns: the thread goes down outside the second one (theme.css).
  const pair = wide && window.innerWidth >= 900;
  // A section with its own paper may be as wide as the window; the margin is always the 480 px column's.
  const left = margin(wide) + (wide ? Math.max(0, w - 480) / 2 : 0), right = pair ? w / 2 + Math.min(window.innerWidth - 160, 980) / 2 + 40 : w - left;
  const all = [...(host.closest(".sp-page")?.querySelectorAll<SVGElement>("svg[data-route]") ?? [])], at = all.findIndex((s) => s.parentElement === host);
  const near = (i: number) => all[i]?.dataset.route;
  const a = crossing(host, near(at - 1), route, w, left, right), b = crossing(host, route, near(at + 1), w, left, right);
  return WAYS[route]({ host, w, h, a, b, left, right });
}
