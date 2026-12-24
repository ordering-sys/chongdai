"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type MouseEvent, type PointerEvent, type RefObject } from "react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { cn } from "@/lib/cn";
import { useLanguage } from "@/lib/i18n";
import { toKhmerNumerals } from "@/lib/khmer";
import { Corners, Leaf, Staff } from "./art";
import { serif } from "./fonts";
import { ChevronIcon, CloseIcon, PagesIcon } from "./icons";
import "./MusicBook.css";
import { AutumnReveal } from "./Reveal";
import { scrollRoot } from "./scroll-root";
import { Heading } from "./sections";
import { Photo, PhotoButton, useHeldPage, type Shot } from "./Viewer";

/** One turn of a page, in ms. */
const TURN = 450;
/** Before a photo has loaded, its place has this shape. */
const GUESS = 0.8;
type Dir = 1 | -1;
type Turn = { from: number; to: number; dir: Dir };
type Ratios = Record<number, number | null>;

/** How far a page has turned after `t` of its time: the corner lifts slowly, the page swings over, and it settles. */
const swing = (t: number) => t ** 2.2 / (t ** 2.2 + (1 - t) ** 1.9);
/** A page let go by a finger only has to finish. */
const settle = (t: number) => 1 - (1 - t) ** 2;

/** One side of a leaf: staff lines, a print held by brass corners, and its number. `index` null is a blank side. Every photo keeps its own shape inside the same area, so turning never moves the page. */
function PageSide({ index, n, side, shots, ratios, onRatio, still = false }: { index: number | null; n: number; side: "left" | "right"; shots: Shot[]; ratios: Ratios; onRatio: (i: number, r: number | null) => void; still?: boolean }) {
  const shot = index === null ? undefined : shots[index];
  const width = Math.max(2, String(n).length);
  const label = (v: number) => String(v).padStart(width, "0");
  return (
    <div className="as-page as-paper" data-side={side}>
      <Staff gap={5} className="as-page-staff" />
      {shot && index !== null && (
        <>
          <div className="as-print-area">
            <div className="as-print" style={{ "--r": ratios[index] || GUESS } as CSSProperties}>
              {still
                ? <Photo src={shot.src} alt="" eager className="size-full object-cover" />
                : <PhotoButton index={index} className="size-full"><Photo src={shot.src} alt={shot.alt} eager={index > 0} onRatio={(r) => onRatio(index, r)} className="size-full object-cover" /></PhotoButton>}
              <Corners />
            </div>
          </div>
          {index === n - 1 && <Leaf kind="wine" className="as-page-leaf" />}
          <p className="as-page-number">
            <span lang="km">{toKhmerNumerals(label(index + 1))} / {toKhmerNumerals(label(n))}</span>
            <span lang="en" className={cn(serif.className, "text-[1.22em] lining-nums tabular-nums")}>{label(index + 1)} / {label(n)}</span>
          </p>
        </>
      )}
    </div>
  );
}

/**
 * The photographs, in the couple's own music book lying open on the piano. The guest
 * turns the pages: with the buttons, a sideways swipe, the arrow keys while the book
 * has focus, or the maple-leaf bookmark, which opens every page at once. Nothing turns
 * by itself or with the scroll, and the book stays open at the page it was left on.
 *
 * One page at a time on phones and in previews; a bound spread of two on wide screens.
 * One photo is a single mounted print. No photo: the page leaves this part out.
 */
export function MusicBook({ shots }: { shots: Shot[] }) {
  const n = shots.length;
  const section = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const sheet = useRef<HTMLDivElement>(null);
  const index = useRef<HTMLDialogElement>(null);
  const reduced = useReducedMotion();
  const km = useLanguage().lang === "km";
  const [page, setPage] = useState(0);
  const [turn, setTurn] = useState<Turn | null>(null);
  const [said, setSaid] = useState<number | null>(null);
  const [wide, setWide] = useState(false);
  const [ratios, setRatios] = useState<Ratios>({});
  const [choosing, setChoosing] = useState(false);
  useHeldPage(choosing);

  /** What handlers and animations need at once, between renders. */
  const now = useRef({ page: 0, turn: null as Turn | null, at: 0, held: false, refocus: false, swiped: false, running: [] as Animation[], flight: 0 });

  const onRatio = useCallback((i: number, r: number | null) => setRatios((all) => (all[i] === r ? all : { ...all, [i]: r })), []);

  // A spread needs the page itself (not a preview's box) and room for two pages.
  useEffect(() => {
    if (!section.current || scrollRoot(section.current)) return;
    const q = window.matchMedia("(min-width: 960px)");
    const sync = () => setWide(q.matches && n > 1);
    sync();
    q.addEventListener("change", sync);
    return () => q.removeEventListener("change", sync);
  }, [n]);

  const per = wide ? 2 : 1;
  const spreads = Math.ceil(n / per);
  const spreadOf = (i: number) => Math.floor(i / per);

  // Load the neighbours of the open page once the book is near, and no more than that.
  useEffect(() => {
    const el = section.current;
    if (!el || n < 2) return;
    const near = [page - per, page - 1, page + 1, page + per, page + per + 1].filter((i) => i >= 0 && i < n && i !== page);
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      for (const i of new Set(near)) {
        const img = new Image();
        img.onload = () => onRatio(i, img.naturalWidth / img.naturalHeight);
        img.onerror = () => onRatio(i, null);
        img.src = shots[i].src;
      }
    }, { rootMargin: "500px" });
    io.observe(el);
    return () => io.disconnect();
  }, [page, per, n, shots, onRatio]);

  /** How a leaf looks when it is `a` of the way over (0: lying on the right, 1: on the left). */
  const look = useCallback((a: number) => {
    const up = Math.sin(Math.PI * a);
    return {
      sheet: { transform: `rotateY(${(-180 * a).toFixed(2)}deg) skewY(${(-2.4 * up).toFixed(2)}deg)` },
      // A single page fades once it is past the binding. The faces fade, not the sheet: that would flatten it, and its photo would show through from behind.
      face: { opacity: wide ? "1" : Math.min(1, Math.max(0, (0.97 - a) / 0.22)).toFixed(3) },
      shade: { opacity: (up * 0.62).toFixed(3) },
    };
  }, [wide]);

  const shades = () => [...(stage.current?.querySelectorAll<HTMLElement>("[data-shade]") ?? [])];
  const faces = () => [...(sheet.current?.querySelectorAll<HTMLElement>(".as-face") ?? [])];
  const place = useCallback((p: number) => {
    const t = now.current.turn;
    if (!t || !sheet.current) return;
    now.current.at = p;
    const l = look(t.dir > 0 ? p : 1 - p);
    Object.assign(sheet.current.style, l.sheet);
    for (const f of faces()) Object.assign(f.style, l.face);
    for (const s of shades()) Object.assign(s.style, l.shade);
  }, [look]);

  const halt = useCallback(() => {
    now.current.flight += 1;
    for (const a of now.current.running) a.cancel();
    now.current.running = [];
  }, []);
  /** The page has landed: it is the open one, the number and the bookmark follow, and it is said once. */
  const land = useCallback((to: number) => {
    halt();
    now.current.turn = null;
    now.current.page = to;
    setTurn(null);
    setPage(to);
    setSaid(to);
  }, [halt]);
  /** Back where it was: a swipe let go too early, or taken over by the browser. */
  const giveUp = useCallback(() => {
    halt();
    now.current.turn = null;
    setTurn(null);
  }, [halt]);

  const run = useCallback((goal: 0 | 1, ms: number, ease: (t: number) => number) => {
    const t = now.current.turn, el = sheet.current;
    if (!t || !el) return;
    halt();
    const start = now.current.at;
    const frames = Array.from({ length: 19 }, (_, i) => look(t.dir > 0 ? start + (goal - start) * ease(i / 18) : 1 - start - (goal - start) * ease(i / 18)));
    const main = el.animate(frames.map((f) => f.sheet), { duration: ms, fill: "forwards" });
    now.current.running = [main, ...faces().map((s) => s.animate(frames.map((f) => f.face), { duration: ms, fill: "forwards" })), ...shades().map((s) => s.animate(frames.map((f) => f.shade), { duration: ms, fill: "forwards" }))];
    const flight = now.current.flight;
    // Only if nothing has taken over since.
    main.onfinish = () => { if (now.current.flight !== flight) return; if (goal) land(t.to); else giveUp(); };
  }, [halt, look, land, giveUp]);

  /** Opens another page. A turn already under way lands first, so quick taps are never lost. */
  const open = useCallback((to: number, held = false) => {
    const s = now.current;
    if (s.turn) land(s.turn.to);
    if (to < 0 || to >= n || to === s.page) return false;
    s.refocus = !!stage.current?.contains(document.activeElement);
    if (reduced && !held) { land(to); return true; }
    if (wide && Math.floor(to / 2) === Math.floor(s.page / 2)) { land(to); return true; }
    s.turn = { from: s.page, to, dir: to > s.page ? 1 : -1 };
    s.at = 0;
    s.held = held;
    setTurn(s.turn);
    return true;
  }, [n, reduced, wide, land]);

  /** The page (or the spread's first page) next to the one open, or being opened. -1: there is none. */
  const beside = (dir: Dir) => {
    const s = now.current, at = spreadOf(s.turn ? s.turn.to : s.page) + dir;
    return at < 0 || at >= spreads ? -1 : at * per;
  };
  const step = (dir: Dir) => { const to = beside(dir); if (to >= 0) open(to); };

  useLayoutEffect(() => {
    const s = now.current;
    if (turn) {
      place(s.at);
      if (!s.held) run(1, TURN, swing);
    }
    // The photo that had focus has been turned away: focus goes to the one now open.
    if (s.refocus && !stage.current?.contains(document.activeElement)) stage.current?.querySelector<HTMLElement>("[data-photo]")?.focus({ preventScroll: true });
    if (!turn) s.refocus = false;
    // A change of layout or motion setting must not start the turn again: only a new turn does.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [turn, page]);
  useEffect(() => halt, [halt]);

  /*
   * A finger on the page. Until it has clearly gone sideways the browser may scroll
   * (`touch-action: pan-y pinch-zoom`), so an upward or a slanted swipe is always the page's.
   */
  const finger = useRef<{ id: number; x: number; y: number; t: number; mode: "ask" | "turn" | "leave" } | null>(null);
  const onPointerDown = (e: PointerEvent) => {
    now.current.swiped = false;
    if (e.pointerType === "mouse" || n < 2) return;
    // A second finger: this is a pinch.
    if (finger.current) { letGo(false); finger.current = { ...finger.current, mode: "leave" }; return; }
    finger.current = { id: e.pointerId, x: e.clientX, y: e.clientY, t: e.timeStamp, mode: "ask" };
  };
  const onPointerMove = (e: PointerEvent) => {
    const f = finger.current;
    if (!f || f.id !== e.pointerId || f.mode === "leave") return;
    const dx = e.clientX - f.x, dy = e.clientY - f.y;
    if (f.mode === "ask") {
      if (Math.abs(dy) > 12 && Math.abs(dx) <= Math.abs(dy) * 1.6) { f.mode = "leave"; return; }
      if (Math.abs(dx) <= 12 || Math.abs(dx) <= Math.abs(dy) * 1.6) return;
      now.current.swiped = true;
      const to = beside(dx < 0 ? 1 : -1);
      if (to < 0 || !open(to, true)) { f.mode = "leave"; return; }
      f.mode = "turn";
      stage.current?.setPointerCapture(e.pointerId);
    }
    const t = now.current.turn;
    if (!t || !stage.current) return;
    place(Math.min(0.94, Math.max(0, ((t.dir > 0 ? -dx : dx) - 10) / (stage.current.clientWidth / per))));
  };
  /** The finger has left the page: it finishes if it had gone far or fast enough, and falls back if not. */
  const letGo = (done: boolean) => {
    if (finger.current?.mode !== "turn" || !now.current.turn) return;
    now.current.held = false;
    if (reduced) { if (done) land(now.current.turn.to); else giveUp(); return; }
    const rest = done ? 1 - now.current.at : now.current.at;
    run(done ? 1 : 0, Math.max(120, TURN * 0.85 * rest), settle);
  };
  const onPointerUp = (e: PointerEvent) => {
    const f = finger.current;
    if (!f || f.id !== e.pointerId) return;
    const dx = Math.abs(e.clientX - f.x), fast = dx > 28 && dx / Math.max(1, e.timeStamp - f.t) > 0.45;
    letGo(fast || now.current.at > 0.3);
    finger.current = null;
  };
  const onPointerCancel = (e: PointerEvent) => {
    if (finger.current?.id !== e.pointerId) return;
    letGo(false);
    finger.current = null;
  };
  // A swipe that ends on a photo doesn't open it.
  const onClickCapture = (e: MouseEvent) => {
    if (!now.current.swiped) return;
    now.current.swiped = false;
    e.preventDefault();
    e.stopPropagation();
  };

  const num = (v: number) => (km ? toKhmerNumerals(v) : String(v));
  const sides = { n, shots, ratios, onRatio };
  const at = (i: number) => (i >= 0 && i < n ? i : null);
  const shown = turn ? turn.to : page;

  if (n === 0) return null;

  if (n === 1) {
    return (
      <section ref={section} id="as-gallery" aria-labelledby="as-gallery-title" className="as-bookroom as-walnut">
        <Heading id="as-gallery-title" km="រូបភាពរបស់យើង" en="Our photograph" className="text-center" />
        <AutumnReveal className="mt-8">
          <figure className="as-single as-paper as-lift">
            <Staff gap={5} className="as-page-staff" />
            <div className="as-print as-print-single" style={{ "--r": ratios[0] || GUESS } as CSSProperties}>
              <PhotoButton index={0} className="size-full"><Photo src={shots[0].src} alt={shots[0].alt} onRatio={(r) => onRatio(0, r)} className="size-full object-cover" /></PhotoButton>
              <Corners />
            </div>
          </figure>
        </AutumnReveal>
      </section>
    );
  }

  // Which photo each side shows. While a page turns, the sides under it already show what it will uncover.
  const forward = !turn || turn.dir > 0;
  const f = spreadOf(turn ? turn.from : page), t = spreadOf(shown);
  const under = wide
    ? { left: at(2 * (forward ? f : t)), right: at(2 * (forward ? t : f) + 1) }
    : { left: null, right: at(forward ? shown : turn!.from) };
  const front = turn && (wide ? at(2 * (forward ? f : t) + 1) : at(forward ? turn.from : turn.to));
  const back = turn && wide ? at(2 * (forward ? t : f)) : null;
  // A last page without a partner lies in the middle, by itself.
  const solo = wide && at(2 * t + 1) === null;
  const progress = spreads > 1 ? spreadOf(page) / (spreads - 1) : 0;
  const first = spreadOf(shown) === 0, last = spreadOf(shown) === spreads - 1;

  return (
    <section ref={section} id="as-gallery" aria-labelledby="as-gallery-title" data-wide={wide || undefined} className="as-bookroom as-walnut">
      <Heading id="as-gallery-title" km="រូបភាពរបស់យើង" en="Our photographs" className="px-7 text-center" />
      <p className="mt-1 px-7 text-center text-[16px] text-[#E8DDC9]">
        <span lang="km" className="block leading-[1.85] text-balance"><span className="pointer-coarse:hidden">បើកទំព័រ ឬចុចរូបដើម្បីពង្រីក</span><span className="not-pointer-coarse:hidden">អូសទំព័រទៅចំហៀង ឬចុចរូបដើម្បីពង្រីក</span></span>
        <span lang="en" className="mt-2.5 block leading-[1.6] text-balance"><span className="pointer-coarse:hidden">Turn the pages, or click a photo to enlarge it</span><span className="not-pointer-coarse:hidden">Swipe to turn the page, tap a photo to enlarge it</span></span>
      </p>

      <AutumnReveal className="mt-7">
        <div
          role="group"
          aria-label={km ? "សៀវភៅរូបភាព" : "Photo book"}
          onKeyDown={(e) => {
            if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
            e.preventDefault();
            step(e.key === "ArrowRight" ? 1 : -1);
          }}
        >
          <div className="as-book as-lift" data-solo={solo || undefined} style={{ "--p": progress } as CSSProperties}>
            <span aria-hidden className="as-boards" />
            <span aria-hidden className="as-edges" />
            {/* The turning is by finger; the same turns are on the buttons below and the arrow keys. */}
            <div ref={stage} className="as-stage" onPointerDown={onPointerDown} onPointerMove={onPointerMove} onPointerUp={onPointerUp} onPointerCancel={onPointerCancel} onClickCapture={onClickCapture}>
              {wide && <div className="as-slot as-slot-left"><PageSide key={under.left} index={under.left} side="left" {...sides} /><span aria-hidden data-shade className="as-shade as-shade-left" /></div>}
              <div className={cn("as-slot as-slot-right", wide && under.right === null && "as-slot-gone")}><PageSide key={under.right} index={under.right} side="right" {...sides} /><span aria-hidden data-shade className="as-shade as-shade-right" /></div>
              {turn && (
                <div ref={sheet} key={`${turn.from}-${turn.to}`} aria-hidden inert className="as-sheet">
                  <div className="as-face"><PageSide index={front} side="right" still {...sides} /><span data-shade className="as-shade as-shade-face" /></div>
                  <div className="as-face as-face-back"><PageSide index={back} side="left" still {...sides} /><span data-shade className="as-shade as-shade-face" /></div>
                </div>
              )}
              <span aria-hidden className="as-gutter" />
            </div>
            <span aria-hidden className="as-spine"><span className="as-stitch" /></span>
            <Bookmark km={km} onOpen={() => { index.current?.showModal(); setChoosing(true); }} />
          </div>

          <div className="as-book-controls">
            <button type="button" onClick={() => step(-1)} aria-disabled={first} className="as-btn as-btn-wood"><ChevronIcon dir="left" size={21} /><span lang="km">រូបមុន</span><span lang="en">Previous</span></button>
            <button type="button" aria-haspopup="dialog" onClick={() => { index.current?.showModal(); setChoosing(true); }} className="as-btn as-btn-quiet"><PagesIcon size={21} /><span lang="km">ទាំងអស់</span><span lang="en">All</span></button>
            <button type="button" onClick={() => step(1)} aria-disabled={last} className="as-btn as-btn-wood"><span lang="km">រូបបន្ទាប់</span><span lang="en">Next</span><ChevronIcon dir="right" size={21} /></button>
          </div>
          <p className="sr-only lang-both" aria-live="polite">{said === null ? "" : km ? `រូបភាពទី${num(said + 1)} ក្នុងចំណោម ${num(n)}` : `Photo ${num(said + 1)} of ${num(n)}`}</p>
        </div>
      </AutumnReveal>

      <PageIndex dialog={index} shots={shots} page={page} km={km} open={choosing} onClose={() => setChoosing(false)} onPick={(i) => { index.current?.close(); open(i); }} />
    </section>
  );
}

/** An oxblood ribbon with a golden maple leaf at its end. It rests lower the further on the book is open, and opens every page at once. */
function Bookmark({ km, onOpen }: { km: boolean; onOpen: () => void }) {
  return (
    <button type="button" aria-haspopup="dialog" aria-label={km ? "ជ្រើសរើសទំព័រ" : "Choose a page"} onClick={onOpen} className="as-bookmark">
      <span aria-hidden className="as-sway block size-full"><span className="as-ribbon" /><Leaf kind="gold" className="as-bookmark-leaf" /></span>
    </button>
  );
}

/** Every page, small, in the couple's own order. Choosing one closes the index and turns the book there; focus returns to the button that opened it. */
function PageIndex({ dialog, shots, page, km, open, onClose, onPick }: { dialog: RefObject<HTMLDialogElement | null>; shots: Shot[]; page: number; km: boolean; open: boolean; onClose: () => void; onPick: (i: number) => void }) {
  const num = (v: number) => String(v).padStart(Math.max(2, String(shots.length).length), "0");
  return (
    <dialog ref={dialog} aria-labelledby="as-index-title" onClose={onClose} onClick={(e) => { if (e.target === e.currentTarget) e.currentTarget.close(); }} className="as-index as-paper">
      {open && (
        <div className="p-5">
          <div className="flex items-center justify-between gap-3">
            <h3 id="as-index-title">
              <span lang="km" className="block font-moul text-[17px] leading-[1.9]">រូបភាពទាំងអស់</span>
              <span lang="en" className={cn(serif.className, "block text-[27px] leading-[1.2]")}>All photographs</span>
            </h3>
            <button type="button" onClick={() => dialog.current?.close()} aria-label={km ? "បិទ" : "Close"} className="as-round as-round-paper size-11"><CloseIcon size={20} /></button>
          </div>
          <ol className="mt-4 grid grid-cols-3 gap-3 sm:grid-cols-4">
            {shots.map((s, i) => (
              <li key={i}>
                <button type="button" onClick={() => onPick(i)} aria-current={i === page ? "true" : undefined} aria-label={km ? `រូបភាពទី${toKhmerNumerals(i + 1)}` : `Photo ${i + 1}`} className="as-index-item">
                  <Photo src={s.src} alt="" className="aspect-3/4 w-full object-cover" />
                  <span aria-hidden className="block pt-1 pb-0.5 text-center text-[15px]"><span lang="km" className="leading-[1.7]">{toKhmerNumerals(num(i + 1))}</span><span lang="en" className={cn(serif.className, "leading-[1.4] lining-nums")}>{num(i + 1)}</span></span>
                </button>
              </li>
            ))}
          </ol>
        </div>
      )}
    </dialog>
  );
}
