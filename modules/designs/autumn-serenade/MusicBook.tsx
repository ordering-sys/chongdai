"use client";
/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */

import { useCallback, useContext, useEffect, useRef, useState, type CSSProperties, type MouseEvent, type PointerEvent, type ReactNode, type RefObject } from "react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { cn } from "@/lib/cn";
import { useLanguage } from "@/lib/i18n";
import { toKhmerNumerals } from "@/lib/khmer";
import { DoorsOpenContext } from "@/modules/guest/components/reveal";
import { Corners, Leaf, Staff } from "./art";
import { clamp, cue, ease, held, span } from "./film";
import { serif } from "./fonts";
import { CloseIcon, PagesIcon } from "./icons";
import { ART } from "./palette";
import "./MusicBook.css";
import { scrollRoot } from "./scroll-root";
import { Photo, PhotoButton, useHeldPage, type Shot } from "./Viewer";

/** The book's film, in screens: the cover opens until `OPEN`, then every page is held for `HOLD` and turned in `TURN`. */
const COVER = -0.16, OPEN = 0.4, HOLD = 0.36, TURN = 0.46;
/** How many strips a page is made of as it curls, and how far its outer edge is ahead of the rest. */
const STRIPS = { narrow: 9, wide: 12 }, CURL = 0.42;
/** Before a photo has loaded, its place has this shape. */
const GUESS = 0.8;
type Ratios = Record<number, number | null>;
/** What lies on one side of the open book: a photo, or one of the pages without one. */
type Side = number | "cover" | "end" | "blank" | "dahlia";

/** What the guest sees with `s` leaves turned (the cover is the first): the left side and the right side. */
function sides(s: number, n: number, wide: boolean): [Side | null, Side] {
  if (s === 0) return [null, "cover"];
  if (!wide) return [s === 1 ? "end" : "blank", s - 1];
  const left = 2 * (s - 1);
  return [left, left + 1 < n ? left + 1 : "dahlia"];
}
const statesOf = (n: number, wide: boolean) => (wide ? Math.ceil(n / 2) : n);
/** The moment the book has `s` leaves turned and lies still. */
const restAt = (s: number) => (s === 0 ? COVER : OPEN + (s - 1) * (HOLD + TURN) + HOLD * 0.45);
/** How many leaves have been turned at a moment, the one on its way counted in part. */
function turnedAt(at: number, last: number) {
  if (at < OPEN) return ease(COVER, OPEN, at);
  const page = Math.floor((at - OPEN) / (HOLD + TURN));
  return Math.min(last, 1 + page + span(HOLD, HOLD + TURN, at - OPEN - page * (HOLD + TURN)));
}

/** One side of a leaf: staff lines, a print held by brass corners, and its number. Every photo keeps its own shape inside the same area, so turning never moves the page. */
function PageSide({ what, n, side, shots, ratios, onRatio, still = false }: { what: Side; n: number; side: "left" | "right"; shots: Shot[]; ratios: Ratios; onRatio: (i: number, r: number | null) => void; still?: boolean }) {
  if (what === "cover") return <Cover />;
  if (what === "end") return <div className="as-side as-endpaper" data-side={side} />;
  const label = (v: number) => String(v).padStart(2, "0");
  return (
    <div className="as-side as-paper" data-side={side}>
      <Staff gap={5} className="as-side-staff" />
      {what === "dahlia" && <img src={ART.dahliaPressed} alt="" aria-hidden decoding="async" className="as-side-dahlia" />}
      {typeof what === "number" && (
        <>
          <div className="as-print-area">
            <div className="as-print" style={{ "--r": ratios[what] || GUESS } as CSSProperties}>
              {still
                ? <Photo src={shots[what].src} alt="" eager className="size-full object-cover" />
                : <PhotoButton index={what} className="size-full"><Photo src={shots[what].src} alt={shots[what].alt} onRatio={(r) => onRatio(what, r)} className="size-full object-cover" /></PhotoButton>}
              <Corners />
            </div>
          </div>
          {what === n - 1 && n > 1 && <Leaf kind="wine" className="as-side-leaf" />}
          {n > 1 && (
            <p className="as-side-number">
              <span lang="km">{toKhmerNumerals(label(what + 1))}</span>
              <span lang="en" className={cn(serif.className, "text-[1.22em] lining-nums")}>{label(what + 1)}</span>
            </p>
          )}
        </>
      )}
    </div>
  );
}

/** The book's front board: oxblood cloth, a brass fillet, and one maple leaf pressed into it in brass. */
function Cover() {
  return (
    <div aria-hidden className="as-side as-cloth as-board">
      <span className="as-board-rule" />
      <span className="as-board-leaf" />
      <Corners />
    </div>
  );
}

/** A leaf on its way over, in strips that follow one another round a curl. The cover is one stiff board. */
function Turning({ strips, front, back, name }: { strips: number; front: ReactNode; back: ReactNode; name: number }) {
  const strip = (k: number): ReactNode => (
    <span className="as-strip-of" style={{ "--k": k } as CSSProperties}>
      <span className="as-cut"><span>{front}</span><span className="as-cut-shade" /></span>
      <span className="as-cut as-cut-back"><span>{back}</span><span className="as-cut-shade" /></span>
      {k + 1 < strips && strip(k + 1)}
    </span>
  );
  return <div aria-hidden inert data-leaf={name} className={cn("as-turning", name === 0 && "as-turning-board")} style={{ "--n": strips } as CSSProperties}>{strip(0)}</div>;
}

/**
 * The photographs, in the couple's own music book. It comes in closed, opens, and turns its
 * pages by itself as the guest goes down the page; going up turns them back. Each photo is
 * held still for a while on the way. Nothing has to be tapped, but a sideways swipe, the
 * arrow keys and the index go straight to a page, and a tap on a photo opens it whole.
 *
 * One page at a time on phones and in previews, with the binding at the screen's edge; a
 * bound spread of two where there is room. Without motion, all the pages lie side by side.
 */
export function MusicBook({ shots }: { shots: Shot[] }) {
  const n = shots.length;
  const reel = useRef<HTMLDivElement>(null), stage = useRef<HTMLElement>(null);
  const index = useRef<HTMLDialogElement>(null);
  const opened = useContext(DoorsOpenContext);
  const reduced = useReducedMotion();
  const km = useLanguage().lang === "km";
  const [wide, setWide] = useState(false);
  const [near, setNear] = useState(0);
  const [ratios, setRatios] = useState<Ratios>({});
  const [choosing, setChoosing] = useState(false);
  const [said, setSaid] = useState<number | null>(null);
  useHeldPage(choosing);
  const now = useRef({ at: -1, shown: -1, near: 0, refocus: false, swiped: false });
  const onRatio = useCallback((i: number, r: number | null) => setRatios((all) => (all[i] === r ? all : { ...all, [i]: r })), []);

  // A spread needs the page itself (not a preview's box) and room for two pages; a phone on its side has it too.
  useEffect(() => {
    if (!stage.current || scrollRoot(stage.current)) return;
    const q = window.matchMedia("(min-width: 700px), (min-width: 560px) and (max-height: 520px)");
    const sync = () => setWide(q.matches);
    sync();
    q.addEventListener("change", sync);
    return () => q.removeEventListener("change", sync);
  }, []);

  const last = statesOf(n, wide), strips = wide ? STRIPS.wide : STRIPS.narrow;

  /** Puts the book where it is at a moment of its film. */
  const draw = useCallback((at: number) => {
    const el = stage.current;
    if (!el) return;
    const s = now.current;
    const turned = turnedAt(at, last), leaf = Math.min(last - 1, Math.floor(turned)), p = turned - leaf, state = Math.floor(turned + 1e-6);
    s.at = at;
    const book = el.querySelector<HTMLElement>(".as-book")!, open = clamp(turned);
    // It comes up a little turned, and lies straight once it opens. A closed book lies in the middle, an open one by its binding.
    const come = 1 - ease(-0.95, 0.02, at);
    book.style.transform = `translate3d(calc(var(--pg) * ${(wide ? -0.5 * (1 - ease(0, 1, open)) : 0).toFixed(4)}), ${(come * 16).toFixed(2)}vh, 0) rotate(${(come * -7).toFixed(2)}deg) scale(${(1 - come * 0.1).toFixed(4)})`;

    // The pages that lie flat: under a leaf on its way, what it will uncover and what it will cover.
    const moving = p > 0 && p < 1, under = moving ? leaf + 1 : state;
    const left = sides(moving ? leaf : state, n, wide)[0], right = state === 0 && !moving ? sides(1, n, wide)[1] : sides(under, n, wide)[1];
    for (const page of el.querySelectorAll<HTMLElement>("[data-lies]")) {
      const [side, what] = page.dataset.lies!.split(":");
      page.style.visibility = String(side === "left" ? left : right) === what ? "visible" : "hidden";
    }
    for (const t of el.querySelectorAll<HTMLElement>("[data-leaf]")) {
      const k = Number(t.dataset.leaf), here = k === leaf && (moving || (k === 0 && p < 1));
      t.style.visibility = here ? "visible" : "hidden";
      if (!here) continue;
      const parts = t.querySelectorAll<HTMLElement>(".as-strip-of"), count = parts.length;
      // On a phone the end of a turn is off the screen: more of the way is given to what is seen of it.
      const over = wide || k === 0 ? p : p * (0.72 + 0.28 * p * p);
      let before = 0, edge = 0;
      parts.forEach((part, i) => {
        // The outer edge is lifted first; the binding follows.
        const lag = count > 1 ? CURL * (1 - i / (count - 1)) : 0;
        const angle = -180 * ease(0, 1, over * (count > 1 ? 1 + CURL : 1) - lag);
        part.style.transform = `rotateY(${(angle - before).toFixed(3)}deg)`;
        // A page darkens as it stands up, evenly from strip to strip, and its other side more (MusicBook.css).
        const up = Math.sin((-angle * Math.PI) / 180);
        part.style.setProperty("--a", (count > 1 && i > 0 ? edge : up).toFixed(3));
        part.style.setProperty("--b", up.toFixed(3));
        before = angle;
        edge = up;
      });
    }
    el.querySelector<HTMLElement>(".as-boards-left")!.style.visibility = state > 0 && leaf + p >= 1 ? "visible" : "hidden";
    const lift = moving ? Math.sin(Math.PI * p) : 0;
    el.style.setProperty("--uncover", moving && leaf >= 0 ? ((1 - p) * 0.55 * clamp(p * 8)).toFixed(3) : "0");
    el.style.setProperty("--land", (lift * p * 0.7).toFixed(3));
    el.style.setProperty("--open", open.toFixed(4));
    // Where in the photographs: the leaf on the staff, and the number.
    const way = last > 1 ? clamp((turned - 1) / (last - 1)) : open;
    el.style.setProperty("--p", way.toFixed(4));
    const shown = Math.max(0, Math.round(turned) - 1);
    if (shown !== s.shown) {
      s.shown = shown;
      for (const c of el.querySelectorAll<HTMLElement>("[data-count]")) c.hidden = Number(c.dataset.count) !== shown;
    }
    // The next leaves are made ready while a page is held, not while one turns.
    const want = !moving ? state : leaf === s.near || leaf === s.near - 1 ? s.near : leaf;
    if (want !== s.near) { s.near = want; setNear(want); }
    if (!moving && state > 0 && s.refocus) {
      s.refocus = false;
      el.querySelector<HTMLElement>(`[data-lies="${wide ? "left" : "right"}:${wide ? 2 * (state - 1) : state - 1}"] [data-photo]`)?.focus({ preventScroll: true });
    }
  }, [n, wide, last]);

  useEffect(() => {
    if (!reel.current || !stage.current || !opened || reduced) return;
    const el = stage.current;
    const stop = held(reel.current, el, { draw, lag: 120 });
    return () => { stop(); el.querySelector<HTMLElement>(".as-book")?.style.removeProperty("transform"); };
  }, [draw, opened, reduced]);
  // The leaves just made ready have to be where the book is.
  useEffect(() => { if (opened && !reduced) draw(now.current.at); }, [near, ratios, draw, opened, reduced]);

  /** Goes to the page with a photo, or to the next or the one before. */
  const goTo = (i: number, cut = false) => {
    if (!reel.current || !stage.current) return;
    cue(reel.current, stage.current, restAt(wide ? Math.floor(i / 2) + 1 : i + 1), cut);
    setSaid(i);
  };
  const step = (dir: 1 | -1) => {
    const state = Math.round(turnedAt(now.current.at, last)) + dir;
    if (state < 1 || state > last) return;
    goTo(wide ? 2 * (state - 1) : state - 1);
  };

  /* A finger drawn sideways over the book. Up and down is always the page's (`touch-action: pan-y pinch-zoom`). */
  const finger = useRef<{ id: number; x: number; y: number } | null>(null);
  const onPointerDown = (e: PointerEvent) => {
    now.current.swiped = false;
    finger.current = e.pointerType === "mouse" || finger.current ? null : { id: e.pointerId, x: e.clientX, y: e.clientY };
  };
  const onPointerMove = (e: PointerEvent) => {
    const f = finger.current;
    if (!f || f.id !== e.pointerId) return;
    const dx = e.clientX - f.x, dy = e.clientY - f.y;
    if (Math.abs(dx) < 34 || Math.abs(dx) < Math.abs(dy) * 1.6) return;
    finger.current = null;
    now.current.swiped = true;
    step(dx < 0 ? 1 : -1);
  };
  const onPointerEnd = () => { finger.current = null; };
  // A swipe that ends on a photo doesn't open it.
  const onClickCapture = (e: MouseEvent) => {
    if (!now.current.swiped) return;
    now.current.swiped = false;
    e.preventDefault();
    e.stopPropagation();
  };

  if (n === 0) return null;
  const each = { n, shots, ratios, onRatio };
  const title = (
    <div className="as-book-head">
      <h2 id="as-gallery-title">
        <span lang="km" className="block font-moul text-[22px] leading-[1.9] text-balance">រូបភាពរបស់យើង</span>
        <span lang="en" className={cn(serif.className, "block text-[clamp(34px,9.8cqw,42px)] leading-[1.08] text-balance")}>{n === 1 ? "Our photograph" : "Our photographs"}</span>
      </h2>
      {!reduced && n > 1 && (
        <p className="as-book-hint">
          <span lang="km" className="leading-[1.8]">រំកិលឡើងចុះ ទំព័របើកដោយខ្លួនឯង</span>
          <span lang="en" className="leading-[1.5]">Scroll, and the pages turn by themselves</span>
        </p>
      )}
    </div>
  );

  if (reduced) {
    return (
      <section id="as-gallery" aria-labelledby="as-gallery-title" className="as-bookroom as-bookroom-still as-walnut">
        {title}
        <ul className="as-all-pages">{shots.map((_, i) => <li key={i}><PageSide what={i} side="right" {...each} /></li>)}</ul>
      </section>
    );
  }

  // Every page that ever lies flat, each once; `draw` says which are seen.
  const flat = new Map<string, ["left" | "right", Side]>();
  for (let s = 1; s <= last; s++) {
    const [l, r] = sides(s, n, wide);
    if (l !== null) flat.set(`left:${l}`, ["left", l]);
    flat.set(`right:${r}`, ["right", r]);
  }
  const leaves = [near - 1, near].filter((k) => k >= 0 && k < last);
  const num = (v: number) => (km ? toKhmerNumerals(v) : String(v));
  const two = (v: number) => String(v).padStart(2, "0");

  return (
    <div ref={reel} data-film="" className="as-scene as-bookreel" style={{ "--len": (restAt(last) + HOLD * 0.75).toFixed(3) } as CSSProperties}>
      <span id="as-gallery" data-preview-section="gallery" className="as-anchor" style={{ "--rest": restAt(1) } as CSSProperties} />
      <section
        ref={stage}
        aria-labelledby="as-gallery-title"
        data-wide={wide || undefined}
        className="as-stage as-bookroom as-walnut"
        onKeyDown={(e) => {
          if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
          e.preventDefault();
          now.current.refocus = !!(e.target as HTMLElement).closest?.("[data-photo]");
          step(e.key === "ArrowRight" ? 1 : -1);
        }}
      >
        {title}
        <div className="as-book-place">
          <div className="as-book" onPointerDown={onPointerDown} onPointerMove={onPointerMove} onPointerUp={onPointerEnd} onPointerCancel={onPointerEnd} onClickCapture={onClickCapture}>
            <span aria-hidden className="as-boards as-boards-left" />
            <span aria-hidden className="as-boards" />
            {[...flat].map(([key, [side, what]]) => (
              <div key={key} data-lies={key} className={cn("as-lies", side === "left" ? "as-lies-left" : "as-lies-right")}><PageSide what={what} side={side} {...each} /></div>
            ))}
            <span aria-hidden className="as-falls as-falls-left" />
            <span aria-hidden className="as-falls as-falls-right" />
            {leaves.map((k) => (
              <Turning key={`${k}-${strips}`} name={k} strips={k === 0 ? 1 : strips} front={<PageSide what={sides(k, n, wide)[1]} side="right" still {...each} />} back={<PageSide what={sides(k + 1, n, wide)[0]!} side="left" still {...each} />} />
            ))}
          </div>
        </div>
        <div className="as-book-foot">
          {n > 1 && (
            <>
              <span aria-hidden className="as-way"><Staff gap={5} /><span className="as-way-leaf" data-leaf-stop="book" data-leaf-in="0.42"><Leaf kind="copper" /></span></span>
              <p aria-hidden className="as-count lang-both">
                {Array.from({ length: last }, (_, s) => {
                  const a = wide ? 2 * s + 1 : s + 1, b = wide && a < n ? a + 1 : a;
                  return <span key={s} data-count={s} hidden={s > 0}><span lang="km">{toKhmerNumerals(two(a))}{b > a && `–${toKhmerNumerals(two(b))}`} / {toKhmerNumerals(two(n))}</span><span lang="en" className={cn(serif.className, "text-[1.2em] lining-nums tabular-nums")}>{two(a)}{b > a && `–${two(b)}`} / {two(n)}</span></span>;
                })}
              </p>
              <button type="button" aria-haspopup="dialog" onClick={() => { index.current?.showModal(); setChoosing(true); }} className="as-btn as-btn-wood as-btn-all"><PagesIcon size={20} /><span lang="km" className="leading-[1.7]">ទាំងអស់</span><span lang="en">All</span></button>
            </>
          )}
          <p className="sr-only lang-both" aria-live="polite">{said === null ? "" : km ? `រូបភាពទី${num(said + 1)} ក្នុងចំណោម ${num(n)}` : `Photo ${num(said + 1)} of ${num(n)}`}</p>
        </div>
      </section>
      <div className="as-run" />
      {n > 1 && <PageIndex dialog={index} shots={shots} km={km} open={choosing} page={() => { const s = Math.max(0, now.current.shown); return wide ? 2 * s : s; }} onClose={() => setChoosing(false)} onPick={(i) => { index.current?.close(); goTo(i, true); }} />}
    </div>
  );
}

/** Every page, small, in the couple's own order. Choosing one closes the index and opens the book there; focus returns to the button that opened it. */
function PageIndex({ dialog, shots, page, km, open, onClose, onPick }: { dialog: RefObject<HTMLDialogElement | null>; shots: Shot[]; page: () => number; km: boolean; open: boolean; onClose: () => void; onPick: (i: number) => void }) {
  const num = (v: number) => String(v).padStart(2, "0");
  return (
    <dialog ref={dialog} aria-labelledby="as-index-title" onClose={onClose} onClick={(e) => { if (e.target === e.currentTarget) e.currentTarget.close(); }} className="as-index as-paper">
      {open && <IndexPages {...{ dialog, shots, km, onPick, num }} page={page()} />}
    </dialog>
  );
}

function IndexPages({ dialog, shots, page, km, onPick, num }: { dialog: RefObject<HTMLDialogElement | null>; shots: Shot[]; page: number; km: boolean; onPick: (i: number) => void; num: (v: number) => string }) {
  // The page open when the index was opened: it stays marked while the index is up.
  const [here] = useState(page);
  return (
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
            <button type="button" onClick={() => onPick(i)} aria-current={i === here ? "true" : undefined} aria-label={km ? `រូបភាពទី${toKhmerNumerals(i + 1)}` : `Photo ${i + 1}`} className="as-index-item">
              <Photo src={s.src} alt="" className="aspect-3/4 w-full object-cover" />
              <span aria-hidden className="block pt-1 pb-0.5 text-center text-[15px]"><span lang="km" className="leading-[1.7]">{toKhmerNumerals(num(i + 1))}</span><span lang="en" className={cn(serif.className, "leading-[1.4] lining-nums")}>{num(i + 1)}</span></span>
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
}
