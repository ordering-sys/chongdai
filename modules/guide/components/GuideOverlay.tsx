"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { animate } from "motion/react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { ChevronRightIcon, CloseIcon } from "@/components/ui/Icons";
import { cn } from "@/lib/cn";
import { useContent, useLanguage } from "@/lib/i18n";
import { formatNumber } from "@/lib/khmer";
import { guideContent } from "../content";
import { goToStep, stopGuide } from "../lib/state";
import { DEMO_PATH, stepsOf, type TourId } from "../lib/tours";

type Box = { x: number; y: number; w: number; h: number };

const GAP = 14;
const PAD = 8;
/** How long the light and the pointer take to reach the next part. */
const TRAVEL = 750;
const ease = (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2);
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const clamp = (v: number, min: number, max: number) => Math.max(min, Math.min(v, Math.max(min, max)));

/** The step's part of the page. Pages kept alive in the background, and phone or desktop twins, are hidden. */
function findTarget(name: string) {
  return [...document.querySelectorAll<HTMLElement>(`[data-guide="${name}"]`)].find((el) => el.checkVisibility() && el.getBoundingClientRect().width > 0);
}

/** Fixed parts stay where they are when the page scrolls. */
function isPinned(el: HTMLElement) {
  for (let node: HTMLElement | null = el; node; node = node.parentElement) {
    const { position } = getComputedStyle(node);
    if (position === "fixed" || position === "sticky") return true;
  }
  return false;
}

/** Lowest edge of the bars stuck to the top of the page, so a part never stops underneath them. */
function topBars() {
  return Math.max(12, ...[...document.querySelectorAll<HTMLElement>("header")].filter((el) => el.checkVisibility() && getComputedStyle(el).position === "sticky").map((el) => el.offsetHeight + 24));
}

/**
 * One step of a tour: the page dims around the part being explained, a pointer glides to it and
 * taps, and a card says what it is. Next always goes on to the following step, on this page or the
 * next one, so a tour runs from its first step to its last without waiting for the visitor to do
 * anything. Nothing here blocks the page.
 */
export function GuideOverlay({ tour, index }: { tour: TourId; index: number }) {
  const c = useContent(guideContent);
  const { lang } = useLanguage();
  const reduce = useReducedMotion();
  const router = useRouter();
  const steps = stepsOf(tour);
  const step = steps[index];
  const words = c.steps[step.id];
  const last = index === steps.length - 1;
  /** The step after this one is on another page: this step's part is the button that leads there. */
  const leaves = !last && steps[index + 1].page !== step.page;
  const light = useRef<HTMLDivElement>(null);
  const pointer = useRef<HTMLDivElement>(null);
  const card = useRef<HTMLDivElement>(null);
  /** Where the light and the pointer are now; the next step starts from there. */
  const at = useRef<{ box: Box; px: number; py: number } | null>(null);
  const [arrived, setArrived] = useState(false);
  const [pressing, setPressing] = useState(false);
  const pressTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

  // A step on another page mounts this again; between steps on one page only `index` changes.
  const [shown, setShown] = useState(index);
  if (shown !== index) {
    setShown(index);
    setArrived(false);
    setPressing(false);
  }

  useEffect(() => {
    let frame = 0;
    let target: HTMLElement | undefined;
    let begin = 0;
    let landed = false;
    let scroll: { stop: () => void } | null = null;
    let release = () => {};
    const vw = () => document.documentElement.clientWidth;
    const vh = () => window.innerHeight;
    const from = at.current ?? { box: { x: vw() / 2 - 60, y: vh() / 2 - 40, w: 120, h: 80 }, px: vw() - 60, py: vh() - 60 };

    /** Brings the part into the space the card leaves free. */
    const reveal = (el: HTMLElement) => {
      if (isPinned(el)) return;
      const rect = el.getBoundingClientRect();
      const top = topBars() + PAD;
      const cardHeight = card.current?.offsetHeight ?? 200;
      const room = vh() - top - (vw() < 640 || rect.height > vh() * 0.45 ? cardHeight + GAP * 2 : 0);
      const goal = () => {
        const r = el.getBoundingClientRect();
        const y = r.height < room ? top + (room - r.height) / 2 : top;
        return clamp(r.top + window.scrollY - y, 0, document.documentElement.scrollHeight - vh());
      };
      const start = window.scrollY;
      if (reduce) return window.scrollTo(0, goal());
      // Measured on every frame: pictures loading on the way can move the part.
      const glide = animate(0, 1, { duration: Math.min(1.3, 0.6 + Math.abs(goal() - start) / 6000), ease: [0.65, 0, 0.35, 1], onUpdate: (p) => window.scrollTo(0, mix(start, goal(), p)) });
      // The visitor scrolls: they are in charge.
      const events = ["wheel", "touchmove"] as const;
      const stop = () => {
        glide.stop();
        events.forEach((e) => window.removeEventListener(e, stop));
      };
      events.forEach((e) => window.addEventListener(e, stop, { passive: true }));
      scroll = { stop };
    };

    const place = (box: Box | null) => {
      const el = card.current;
      if (!el) return;
      const [w, h, W, H] = [el.offsetWidth, el.offsetHeight, vw(), vh()];
      let x = (W - w) / 2;
      let y = H - h - 16;
      if (box && W < 640) {
        // Phones: at the bottom, or at the top when the part itself is down there.
        if (box.y + box.h > y && box.y > h + 32) y = 12;
      } else if (box) {
        const middle = clamp(box.x + box.w / 2 - w / 2, 16, W - w - 16);
        const beside = clamp(box.y + box.h / 2 - h / 2, 16, H - h - 16);
        if (box.y + box.h + GAP + h < H - 8) [x, y] = [middle, box.y + box.h + GAP];
        else if (box.y - GAP - h > 8) [x, y] = [middle, box.y - GAP - h];
        else if (box.x + box.w + GAP + w < W - 8) [x, y] = [box.x + box.w + GAP, beside];
        else if (box.x - GAP - w > 8) [x, y] = [box.x - GAP - w, beside];
      }
      el.style.transform = `translate(${Math.round(x)}px, ${Math.round(y)}px)`;
      el.style.visibility = "visible";
    };

    const draw = (now: number) => {
      frame = requestAnimationFrame(draw);
      if (!target?.isConnected || !target.checkVisibility()) {
        target = findTarget(step.target);
        if (!target) {
          // Still loading, or not on this page for this visitor: the card explains on its own.
          place(null);
          return;
        }
        begin = now;
        release();
        reveal(target);
        release = () => scroll?.stop();
      }
      const r = target.getBoundingClientRect();
      const [W, H] = [vw(), vh()];
      // Only the part on screen: a long section would put the light's edges out of sight.
      const left = clamp(r.left - PAD, 6, W - 6);
      const top = clamp(r.top - PAD, 6, H - 6);
      const goal: Box = { x: left, y: top, w: clamp(r.right + PAD, left, W - 6) - left, h: clamp(r.bottom + PAD, top, H - 6) - top };
      const t = reduce ? 1 : Math.min(1, (now - begin) / TRAVEL);
      const p = ease(t);
      const box: Box = { x: mix(from.box.x, goal.x, p), y: mix(from.box.y, goal.y, p), w: mix(from.box.w, goal.w, p), h: mix(from.box.h, goal.h, p) };
      const big = goal.h > 160;
      // The pointer curves a little, like a hand.
      const px = mix(from.px, goal.x + goal.w * (big ? 0.5 : 0.62), p);
      const py = mix(from.py, goal.y + (big ? Math.min(goal.h * 0.4, 220) : goal.h * 0.6), p) - Math.sin(p * Math.PI) * 28;
      at.current = { box, px, py };
      if (light.current) {
        const s = light.current.style;
        s.transform = `translate(${box.x}px, ${box.y}px)`;
        s.width = `${box.w}px`;
        s.height = `${box.h}px`;
        s.opacity = "1";
      }
      if (pointer.current) {
        pointer.current.style.transform = `translate(${px}px, ${py}px)`;
        pointer.current.style.opacity = "1";
      }
      place(goal);
      if (t === 1 && !landed) {
        landed = true;
        setArrived(true);
      }
    };
    frame = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(frame);
      release();
    };
  }, [step, reduce]);

  // Screen readers and the keyboard follow the tour.
  useEffect(() => card.current?.focus({ preventScroll: true }), [step]);

  // The light invites a press on the button itself: that goes on with the tour too, instead of leaving it.
  useEffect(() => {
    if (!leaves) return;
    router.prefetch(DEMO_PATH);
    const onClick = (e: MouseEvent) => {
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      if (!(e.target instanceof Node) || !findTarget(step.target)?.contains(e.target)) return;
      e.preventDefault();
      e.stopPropagation();
      router.push(DEMO_PATH);
    };
    window.addEventListener("click", onClick, true);
    return () => window.removeEventListener("click", onClick, true);
  }, [leaves, step, router]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      // A dialog of the page closes first.
      if (e.key === "Escape" && !document.querySelector("dialog[open]")) stopGuide();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
  useEffect(() => () => clearTimeout(pressTimer.current), []);

  /** The end of the long tour leads to the real thing. */
  const toReal = last && step.page === "demo";
  // A new page moves the tour to its step there (guideArrivedAt); on one it doesn't visit, the tour ends.
  const forward = () => {
    if (toReal) return router.push("/app/new");
    if (last) return stopGuide();
    if (!leaves) return goToStep(index + 1);
    setPressing(true);
    // Let the tap be seen before the page changes.
    pressTimer.current = setTimeout(() => router.push(DEMO_PATH), reduce ? 0 : 420);
  };
  const back = () => {
    if (steps[index - 1].page === step.page) goToStep(index - 1);
    else router.push(lang === "en" ? "/en" : "/");
  };
  const n = (value: number) => formatNumber(value, lang);
  const focusRing = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold";

  return (
    <div className="pointer-events-none fixed inset-0 z-[70] overflow-hidden print:hidden">
      <div ref={light} aria-hidden className="absolute top-0 left-0 rounded-[20px] opacity-0 shadow-[0_0_0_200vmax_var(--color-scrim)] ring-2 ring-gold will-change-transform">
        {arrived && <span className="guide-glow absolute inset-0 rounded-[20px]" />}
      </div>

      <div ref={pointer} aria-hidden className="absolute top-0 left-0 z-10 opacity-0 will-change-transform">
        {(arrived || pressing) && <span key={`ripple-${pressing ? "press" : step.id}`} className="guide-tap absolute -top-6 -left-6 size-12 rounded-full bg-gold/60" />}
        <svg key={`arrow-${pressing ? "press" : arrived ? step.id : "go"}`} width="34" height="34" viewBox="0 0 24 24" className={cn("relative drop-shadow-[0_3px_6px_rgba(0,0,0,0.45)]", (arrived || pressing) && "guide-press")}>
          <path d="M3 2.2 20 11l-7.2 2L9.2 20.6Z" className="fill-gold stroke-white" strokeWidth="1.6" strokeLinejoin="round" />
        </svg>
      </div>

      <div
        ref={card}
        role="dialog"
        aria-label={c.label}
        tabIndex={-1}
        style={{ visibility: "hidden" }}
        className="pointer-events-auto absolute top-0 left-0 z-20 w-[min(360px,calc(100vw-24px))] rounded-[22px] bg-raised p-4 text-body shadow-lift outline-hidden will-change-transform motion-safe:transition-transform motion-safe:duration-500 motion-safe:ease-[cubic-bezier(0.22,1,0.36,1)]"
      >
        <div className="flex items-center gap-2">
          <p className="grow text-[13px] leading-[1.7] font-semibold text-gold-deep">{steps.length > 1 ? c.count(n(index + 1), n(steps.length)) : c.label}</p>
          <button type="button" onClick={stopGuide} aria-label={c.close} title={c.close} className={cn("-my-2 -mr-2 flex size-11 cursor-pointer items-center justify-center rounded-xl text-muted hover:bg-sand-light hover:text-body", focusRing)}>
            <CloseIcon size={18} />
          </button>
        </div>
        {/* New words slide in with each step. */}
        <div key={step.id} aria-live="polite" className="motion-safe:animate-rise-in">
          <p className="mt-1 text-lg leading-[1.7] font-bold text-heading">{words.title}</p>
          <p className="mt-0.5 text-[15px] leading-[1.75]">{words.text}</p>
        </div>
        {steps.length > 1 && (
          <div aria-hidden className="mt-3 h-1 overflow-hidden rounded-full bg-line">
            <div className="h-full origin-left rounded-full bg-gold motion-safe:transition-transform motion-safe:duration-500" style={{ transform: `scaleX(${(index + 1) / steps.length})` }} />
          </div>
        )}
        <div className="mt-3 flex justify-end gap-2">
          {index > 0 && (
            <button type="button" onClick={back} className={cn("min-h-11 cursor-pointer rounded-card px-4 text-sm leading-[1.7] font-semibold text-heading hover:bg-sand-light", focusRing)}>
              {c.back}
            </button>
          )}
          <button type="button" onClick={forward} disabled={pressing} className={cn("flex min-h-11 cursor-pointer items-center gap-1.5 rounded-card bg-maroon px-4 text-sm leading-[1.7] font-semibold text-white transition-colors hover:bg-maroon-dark disabled:opacity-60", focusRing)}>
            {toReal ? c.start : last ? c.done : leaves ? c.open : c.next}
            {(toReal || !last) && <ChevronRightIcon size={16} />}
          </button>
        </div>
      </div>
    </div>
  );
}
