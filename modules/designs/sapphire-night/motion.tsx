"use client";

import { useContext, useEffect, useRef, useSyncExternalStore } from "react";
import { motion, useInView, useReducedMotion, useScroll, useTransform, type Variants } from "motion/react";
import { EASE } from "@/components/motion/Motion";
import { cn } from "@/lib/cn";
import { DoorsOpenContext } from "@/modules/guest/components/reveal";
import { type ScrollFrom, SAPPHIRE, SapphireLily } from "./art";
import { SnCorners, SnCrest, SnCrown, SnDividerHalf, SnMedallion, SnRingFrame } from "./ornaments";

/**
 * Sapphire Night's own motion: gold lighting up in the night. Ornaments are
 * uncovered from their centre, gold catches a passing shine, gold vines grow round
 * the cards, a gold line runs down the schedule and fireflies drift at the end.
 * Every part waits for the doors, plays once, and only fades when the guest
 * asks for reduced motion. Only transform, opacity and clip-path animate.
 */

/** The width where the page gets the lighter phone motion (matches the phone rules in app/globals.css). */
const PHONE = "(max-width: 640px)";

/** True on a phone-width screen. False on the server and during hydration, then the real value. */
function usePhone() {
  return useSyncExternalStore(
    (onChange) => {
      const m = window.matchMedia(PHONE);
      m.addEventListener("change", onChange);
      return () => m.removeEventListener("change", onChange);
    },
    () => window.matchMedia(PHONE).matches,
    () => false,
  );
}

/** "show" once the doors are open and the element has scrolled into view. */
function useShow<T extends Element = HTMLDivElement>(onMount = false) {
  const ref = useRef<T>(null);
  const opened = useContext(DoorsOpenContext);
  const inView = useInView(ref, { once: true, margin: "0px 0px -60px 0px" });
  return [ref, opened && (onMount || inView) ? "show" : "hidden"] as const;
}

const SLOW = { duration: 1.1, ease: EASE } as const;

/**
 * True while an endless animation should run: doors open, element on (or near)
 * the screen, motion allowed. Off screen it stops, so it costs scrolling nothing.
 *
 * Loops animate only `opacity` and a whole `transform` string (never `x`, `y`,
 * `rotate` or `repeatDelay`): the browser then runs them off the main thread,
 * which Lenis needs free to move the page on every frame.
 */
function useLoop<T extends Element = HTMLSpanElement>() {
  const ref = useRef<T>(null);
  const opened = useContext(DoorsOpenContext);
  const near = useInView(ref, { margin: "80px 0px" });
  const reduce = useReducedMotion();
  return [ref, opened && near && !reduce] as const;
}

/**
 * A band of light that crosses its `relative overflow-hidden` parent once the
 * parent is shown, then again every few seconds. Off for reduced motion.
 */
function Sweep({ on, delay = 0, every = 6, className, strength = 0.55 }: { on: boolean; delay?: number; every?: number; className?: string; strength?: number }) {
  const [ref, loop] = useLoop();
  const run = on && loop;
  const total = 1.8 + every;
  // The pause between passes is part of the loop: the light waits out of sight.
  return (
    <span ref={ref} aria-hidden className="pointer-events-none absolute inset-0 z-[1]">
      {run && (
        <motion.span
          className={cn("absolute inset-y-0 left-0", className ?? "w-1/3")}
          style={{ background: `linear-gradient(100deg, transparent, rgba(255,246,218,${strength}) 50%, transparent)` }}
          initial={{ transform: "translateX(-120%)" }}
          animate={{ transform: ["translateX(-120%)", "translateX(360%)", "translateX(360%)"] }}
          transition={{ duration: total, times: [0, 1.8 / total, 1], ease: ["easeInOut", "linear"], delay, repeat: Infinity }}
        />
      )}
    </span>
  );
}

/**
 * A soft gold light that passes down over a QR code every few seconds, as if it
 * were being scanned. Fills its `relative overflow-hidden` parent; only runs on
 * screen, off for reduced motion, and moves only a transform.
 */
export function SnScanLight({ delay = 1.6, every = 4 }: { delay?: number; every?: number }) {
  const [ref, loop] = useLoop();
  const total = 1.6 + every;
  return (
    <span ref={ref} aria-hidden className="pointer-events-none absolute inset-0 z-[1]">
      {loop && (
        <motion.span
          className="absolute inset-0"
          style={{ background: "linear-gradient(180deg, transparent 0%, rgba(232,200,114,0) 70%, rgba(232,200,114,0.45) 96%, rgba(255,240,200,0.9) 100%)" }}
          initial={{ transform: "translateY(-100%)" }}
          animate={{ transform: ["translateY(-100%)", "translateY(100%)", "translateY(100%)"] }}
          transition={{ duration: total, times: [0, 1.6 / total, 1], ease: ["easeInOut", "linear"], delay, repeat: Infinity }}
        />
      )}
    </span>
  );
}

/**
 * Wraps a small icon that dips down twice once it scrolls into view, after
 * `delay` seconds: points the guest to a button. Still for reduced motion.
 */
export function SnNudge({ children, delay = 1.4 }: { children: React.ReactNode; delay?: number }) {
  const opened = useContext(DoorsOpenContext);
  const reduce = useReducedMotion();
  return (
    <motion.span
      className="inline-flex"
      whileInView={opened && !reduce ? { transform: ["translateY(0px)", "translateY(4px)", "translateY(0px)", "translateY(4px)", "translateY(0px)"] } : undefined}
      viewport={{ once: true, margin: "0px 0px -60px 0px" }}
      transition={{ duration: 1.2, ease: "easeInOut", delay }}
    >
      {children}
    </motion.span>
  );
}

/** Drifts its content up (or down, with a negative `by`) and back, for as long as it is on screen. */
function Float({ children, by = 3, duration = 4, delay = 0, className }: { children: React.ReactNode; by?: number; duration?: number; delay?: number; className?: string }) {
  const [ref, loop] = useLoop();
  return (
    <motion.span
      ref={ref}
      className={cn("block", className)}
      initial={false}
      animate={{ transform: loop ? ["translateY(0px)", `translateY(${-by}px)`, "translateY(0px)"] : "translateY(0px)" }}
      transition={loop ? { duration, delay, repeat: Infinity, ease: "easeInOut" } : { duration: 0.4 }}
    >
      {children}
    </motion.span>
  );
}

/** A gold glow behind its `relative` parent that breathes while on screen. */
function Glow({ on, className, boxShadow, low, high, duration, delay }: { on: boolean; className: string; boxShadow: string; low: number; high: number; duration: number; delay: number }) {
  const [ref, loop] = useLoop();
  const run = on && loop;
  return (
    <motion.span
      ref={ref}
      aria-hidden
      className={cn("pointer-events-none absolute", className)}
      style={{ boxShadow }}
      initial={{ opacity: 0 }}
      animate={{ opacity: run ? [low, high, low] : on ? low : 0 }}
      transition={run ? { duration, delay, repeat: Infinity, ease: "easeInOut" } : { duration: 0.6 }}
    />
  );
}

/** A lily that turns open as its parent shows (for a parent with "hidden" / "show" variants). */
function lilyBloom(reduce: boolean | null, delay: number): Variants {
  return {
    hidden: { opacity: 0, scale: reduce ? 1 : 0.3, rotate: reduce ? 0 : -90 },
    show: { opacity: 1, scale: 1, rotate: 0, transition: { duration: 1, ease: EASE, delay } },
  };
}

/**
 * The gold crest laid down from its centre outwards, then its heart (the sapphire bud,
 * or the real lily with `lily`) catches the light. Needs a parent with "hidden" / "show" variants.
 */
function CrestReveal({ lily, delay }: { lily?: boolean; delay: number }) {
  const reduce = useReducedMotion();
  return (
    <motion.span
      className="block"
      variants={{
        // Inset past the edges at the end, so the gold's shadow is never cut.
        hidden: reduce ? { opacity: 0 } : { opacity: 0, clipPath: "inset(-20% 50% -20% 50%)" },
        show: { opacity: 1, clipPath: "inset(-20% -10% -20% -10%)", transition: { duration: 1.3, ease: EASE, delay } },
      }}
    >
      <SnCrest
        glintAt={delay + 2}
        heart={lily ? (
          <motion.img
            src={SAPPHIRE.art("lily")} alt="" draggable={false}
            className="w-full max-w-none drop-shadow-[0_2px_6px_rgba(0,0,0,0.45)] select-none"
            variants={lilyBloom(reduce, delay + 0.15)}
          />
        ) : undefined}
      />
    </motion.span>
  );
}

/** The crest over the cover's title (with the lily) or a section's: it is laid down as it shows. */
export function SnCrestIn({ lily, width, className, delay = 0, onMount }: { lily?: boolean; width: number; className?: string; delay?: number; onMount?: boolean }) {
  const [ref, state] = useShow(onMount);
  return (
    <motion.div ref={ref} initial="hidden" animate={state} className={className} style={{ width }}>
      <CrestReveal lily={lily} delay={delay} />
    </motion.div>
  );
}

/**
 * The divider: the real lily turns open, then gold lines strung with beads draw out
 * to both sides of it. Needs a parent with "hidden" / "show" variants.
 */
function DividerRow({ lily, delay, className }: { lily: number; delay: number; className?: string }) {
  const reduce = useReducedMotion();
  const half: Variants = {
    hidden: reduce ? { opacity: 0 } : { opacity: 0, scaleX: 0 },
    show: { opacity: 1, scaleX: 1, transition: { duration: 1.2, ease: EASE, delay: delay + 0.25 } },
  };
  return (
    <div aria-hidden className={cn("flex items-center", className)}>
      <motion.span className="min-w-0 grow origin-right" variants={half}><SnDividerHalf flip glintAt={delay + 2.4} className="w-full" /></motion.span>
      <motion.span className="-mx-0.5 shrink-0" variants={lilyBloom(reduce, delay)}><SapphireLily size={lily} /></motion.span>
      <motion.span className="min-w-0 grow origin-left" variants={half}><SnDividerHalf glintAt={delay + 2.4} className="w-full" /></motion.span>
    </div>
  );
}

/** A divider on its own: shows as it scrolls into view (or with the cover, `onMount`). */
export function SnDivider({ width = 200, lily = 34, className, delay = 0, onMount }: { width?: number; lily?: number; className?: string; delay?: number; onMount?: boolean }) {
  const [ref, state] = useShow(onMount);
  return (
    <motion.div ref={ref} initial="hidden" animate={state} className={cn("mx-auto max-w-full", className)} style={{ width }}>
      <DividerRow lily={lily} delay={delay} className="w-full" />
    </motion.div>
  );
}

/** Fireflies spread down the whole page. Fixed values, so server and browser agree. */
const PAGE_FIREFLIES = Array.from({ length: 44 }, (_, i) => ({
  // Spread across the width whether or not phones drop every second one.
  left: `${((i * 37 + 11) % 92) + 4}%`,
  top: `${1 + ((i * 2.23 + (i % 3) * 0.5) % 98)}%`,
  size: 3 + (i % 3),
  duration: `${6 + (i % 5) * 1.3}s`,
  delay: `${-((i * 1.7) % 8)}s`,
  fx: `${(i % 2 ? 1 : -1) * (10 + (i % 4) * 7)}px`,
  fy: `${-(18 + (i % 5) * 9)}px`,
}));

/**
 * Keeps scrolling smooth. While the guest scrolls, the page's ambient motion
 * (fireflies, stars, drifting light, the gold glints and sparkles drawn in SVG)
 * holds still, and it carries on a moment after the scroll stops. Gold glints off
 * screen, or in a closed sheet, stay paused too. Renders an empty marker inside the
 * page's root box.
 */
export function SnCalmScroll() {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const root = ref.current?.parentElement;
    if (!root) return;
    const svgs = new Set<SVGSVGElement>();
    const inView = new Set<SVGSVGElement>();
    let scrolling = false;
    const set = (svg: SVGSVGElement, run: boolean) => { if (run) svg.unpauseAnimations(); else svg.pauseAnimations(); };
    const apply = () => svgs.forEach((svg) => set(svg, !scrolling && inView.has(svg)));
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        const svg = e.target as SVGSVGElement;
        if (e.isIntersecting) inView.add(svg); else inView.delete(svg);
        if (!scrolling) set(svg, e.isIntersecting);
      }
    }, { rootMargin: "100px 0px" });
    // Only SVGs that animate (the ornaments' glint and sparkle), in the page and in its sheets
    // (dialogs sit outside the page box); found again when the page changes. A closed sheet's
    // SVGs count as off screen, so they stay paused.
    const scan = () => document.body.querySelectorAll<SVGSVGElement>("svg").forEach((svg) => {
      if (svgs.has(svg) || !svg.querySelector("animate, animateTransform")) return;
      svgs.add(svg); io.observe(svg);
    });
    scan();
    const mo = new MutationObserver(scan);
    mo.observe(document.body, { childList: true, subtree: true });
    let timer = 0;
    const onScroll = () => {
      if (!scrolling) { scrolling = true; root.setAttribute("data-sn-scrolling", ""); apply(); }
      clearTimeout(timer);
      timer = window.setTimeout(() => { scrolling = false; root.removeAttribute("data-sn-scrolling"); apply(); }, 220);
    };
    // Capture, so the scroll of a preview's own scroller counts as well as the page's.
    document.addEventListener("scroll", onScroll, { capture: true, passive: true });
    return () => {
      document.removeEventListener("scroll", onScroll, { capture: true });
      clearTimeout(timer); io.disconnect(); mo.disconnect();
      root.removeAttribute("data-sn-scrolling");
    };
  }, []);
  return <span ref={ref} hidden />;
}

/**
 * Gold fireflies drifting and glowing all down the page, behind its content. Plain
 * CSS (`sn-firefly` in app/globals.css): off the main thread, fewer on phones,
 * hidden for "reduce motion".
 */
export function SnPageFireflies() {
  return (
    <span aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {PAGE_FIREFLIES.map((f, i) => (
        <span
          key={i}
          className="sn-firefly absolute rounded-full bg-[#FFE6A3] shadow-[0_0_10px_3px_rgba(232,200,114,0.65)]"
          style={{ left: f.left, top: f.top, width: f.size, height: f.size, animationDuration: f.duration, animationDelay: f.delay, "--fx": f.fx, "--fy": f.fy } as React.CSSProperties}
        />
      ))}
    </span>
  );
}

/** Where and how often shooting stars cross a sky; fixed so the server and browser agree. */
const SHOOTING = [
  { top: "14%", left: "70%", duration: "11s", delay: "-2s" },
  { top: "34%", left: "92%", duration: "14s", delay: "-8.5s" },
];

/**
 * Now and then a gold shooting star streaks down across the night (`sn-shoot`
 * in app/globals.css). Covers a `relative` box, or where `className` places it.
 */
export function SnShootingStars({ className = "inset-0" }: { className?: string }) {
  return (
    <span aria-hidden className={cn("pointer-events-none absolute overflow-hidden", className)}>
      {SHOOTING.map((s, i) => (
        <span
          key={i}
          className="sn-shoot absolute block h-[1.5px] w-[110px] rounded-full"
          style={{
            top: s.top, left: s.left, animationDuration: s.duration, animationDelay: s.delay,
            background: "linear-gradient(90deg, #FFF6DA, rgba(232,200,114,0.55) 25%, transparent)",
            boxShadow: "0 0 6px rgba(255,236,190,0.6)",
          }}
        />
      ))}
    </span>
  );
}

/** Fixed positions so the server and the browser draw the same stars. A few are four-point sparkles. */
const STARS = Array.from({ length: 16 }, (_, i) => ({
  left: `${(i * 61 + 7) % 96}%`,
  top: `${(i * 37 + 11) % 92}%`,
  size: i % 5 === 0 ? 9 : 1.5 + (i % 3) * 0.6,
  sparkle: i % 5 === 0,
  duration: `${2.6 + (i % 4) * 0.9}s`,
  delay: `${-((i * 0.83) % 4)}s`,
}));

/**
 * The night sky behind a `relative` box (all of it, or where `className` places it): a few stars that twinkle. Plain CSS
 * (`sn-star` in app/globals.css), so it costs the page no JavaScript; still,
 * half-lit stars for "reduce motion".
 */
export function SnStars({ className }: { className?: string }) {
  return (
    <span aria-hidden className={cn("pointer-events-none absolute overflow-hidden", className ?? "inset-0")}>
      {STARS.map((s, i) => (
        <span
          key={i}
          className="sn-star absolute opacity-50"
          style={{ left: s.left, top: s.top, width: s.size, height: s.size, animationDuration: s.duration, animationDelay: s.delay }}
        >
          {s.sparkle ? (
            <svg viewBox="-10 -10 20 20" className="size-full overflow-visible">
              <path d="M0 -10 L1.6 -1.6 L10 0 L1.6 1.6 L0 10 L-1.6 1.6 L-10 0 L-1.6 -1.6 Z" fill="#FFF6DA" />
            </svg>
          ) : (
            <span className="block size-full rounded-full bg-[#FFF6DA] shadow-[0_0_4px_1px_rgba(255,240,200,0.55)]" />
          )}
        </span>
      ))}
    </span>
  );
}

/** Gold text that catches one soft shine as it appears. */
export function SnShine({ children, className, delay = 0, onMount }: { children: React.ReactNode; className?: string; delay?: number; onMount?: boolean }) {
  const [ref, state] = useShow<HTMLSpanElement>(onMount);
  const reduce = useReducedMotion();
  return (
    <motion.span
      ref={ref}
      className={cn("inline-block bg-clip-text text-transparent", className)}
      style={{
        backgroundImage: `linear-gradient(105deg, ${SAPPHIRE.goldLight} 0%, ${SAPPHIRE.goldLight} 40%, #FFF6DA 50%, ${SAPPHIRE.goldLight} 60%, ${SAPPHIRE.goldLight} 100%)`,
        backgroundSize: "250% 100%",
      }}
      variants={{
        hidden: { opacity: 0, y: reduce ? 0 : 14, backgroundPosition: "100% 0%" },
        show: {
          opacity: 1, y: 0, backgroundPosition: reduce ? "100% 0%" : "0% 0%",
          transition: { opacity: { duration: 0.8, delay }, y: { ...SLOW, delay }, backgroundPosition: { duration: 1.6, ease: "easeInOut", delay: delay + 0.5 } },
        },
      }}
      initial="hidden"
      animate={state}
    >
      {children}
    </motion.span>
  );
}

/**
 * The couple's photo in the Angkor frame's window: it settles from a slow zoom,
 * and drifts a little slower than the page as it scrolls, for depth.
 */
export function SnCoverPhoto({ src, className }: { src: string; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const opened = useContext(DoorsOpenContext);
  const reduce = useReducedMotion();
  // On phones the photo stays put while scrolling (the arch around it sinks in CSS instead).
  const phone = usePhone();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : ["-5%", "5%"]);
  return (
    <div ref={ref} className={cn("overflow-hidden", className)}>
      <motion.img
        src={src}
        alt=""
        className="h-[112%] w-full -translate-y-[6%] object-cover"
        style={phone ? undefined : { y }}
        initial={false}
        animate={opened && !reduce ? { scale: 1 } : { scale: reduce ? 1 : 1.12 }}
        transition={{ duration: 6, ease: [0.16, 1, 0.3, 1] }}
      />
    </div>
  );
}

/**
 * A section head, open on the night sky like a title card: the gold crest is laid
 * down from its sapphire outwards, the Khmer title rises and catches one gold shine,
 * the English follows in italics, then gold lines strung with beads draw out to
 * both sides of a lily that turns open.
 */
export function SnBand({ km, en, accent }: { km: string; en: string; accent: string }) {
  const [ref, state] = useShow();
  const reduce = useReducedMotion();
  const rise = (delay: number): Variants => ({
    hidden: { opacity: 0, y: reduce ? 0 : 18 },
    show: { opacity: 1, y: 0, transition: { ...SLOW, delay } },
  });
  return (
    <motion.div ref={ref} initial="hidden" animate={state} className="relative mt-24 flex flex-col items-center px-8">
      <span className="block w-[150px]"><CrestReveal delay={0} /></span>
      <h2 className="mt-1 flex flex-col items-center">
        {/* The Khmer title rises in, then a soft gold shine crosses it once. */}
        <motion.span
          lang="km"
          className="bg-clip-text font-moul text-[30px] leading-[1.9] text-transparent"
          style={{
            backgroundImage: `linear-gradient(105deg, ${SAPPHIRE.goldLight} 0%, ${SAPPHIRE.goldLight} 40%, #FFF6DA 50%, ${SAPPHIRE.goldLight} 60%, ${SAPPHIRE.goldLight} 100%)`,
            backgroundSize: "250% 100%",
          }}
          variants={{
            hidden: { opacity: 0, y: reduce ? 0 : 18, backgroundPosition: "100% 0%" },
            show: {
              opacity: 1, y: 0, backgroundPosition: reduce ? "100% 0%" : "0% 0%",
              transition: { opacity: { duration: 0.8, delay: 0.25 }, y: { ...SLOW, delay: 0.25 }, backgroundPosition: { duration: 1.6, ease: "easeInOut", delay: 0.9 } },
            },
          }}
        >
          {km}
        </motion.span>
        <motion.span lang="en" className="-mt-1 font-serif text-[16px] italic" style={{ color: accent }} variants={rise(0.45)}>{en}</motion.span>
      </h2>
      <DividerRow lily={30} delay={0.65} className="mt-3 w-full max-w-[280px]" />
    </motion.div>
  );
}

/** An ivory card with gold vines outside its corners: they grow out from the card as it opens, and never cover it. */
export function SnFramedCard({ children, className, cardClassName, small }: { children: React.ReactNode; className?: string; cardClassName?: string; small?: boolean }) {
  const [ref, state] = useShow();
  const reduce = useReducedMotion();
  return (
    <motion.div ref={ref} initial="hidden" animate={state} className={cn("relative", className)}>
      <motion.span
        aria-hidden
        className="pointer-events-none absolute inset-0 z-10"
        variants={{
          hidden: reduce ? { opacity: 0 } : { opacity: 0, scale: 0.9 },
          show: { opacity: 1, scale: 1, transition: { duration: 1, ease: EASE, delay: 0.3 } },
        }}
      >
        <SnCorners size={small ? 76 : 88} />
      </motion.span>
      <motion.div
        className={cn("relative rounded-[12px] bg-ivory shadow-[0_0_0_2px_rgba(201,162,75,0.9)]", cardClassName)}
        variants={{
          hidden: { opacity: 0, y: reduce ? 0 : 16 },
          show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: EASE } },
        }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

/**
 * The invitation card from Canva: ivory, a gold edge and a thin inner gold
 * border, a blue water lily on each corner and the gold crown standing on its top
 * edge. The card rises, the crown is laid down from its centre and the lilies turn open.
 */
export function SnInviteCard({ children, className }: { children: React.ReactNode; className?: string }) {
  const [ref, state] = useShow();
  const reduce = useReducedMotion();
  const corner = (delay: number): Variants => ({
    hidden: { opacity: 0, scale: reduce ? 1 : 0.3, rotate: reduce ? 0 : -90 },
    show: { opacity: 1, scale: 1, rotate: 0, transition: { duration: 1, ease: EASE, delay } },
  });
  const corners = ["-top-1 -left-1", "-top-1 -right-1", "-bottom-1 -left-1", "-bottom-1 -right-1"];
  return (
    <motion.div ref={ref} initial="hidden" animate={state} className={cn("relative pt-14", className)}>
      <motion.div
        className="relative rounded-[12px] bg-ivory px-9 pt-14 pb-12 text-charcoal shadow-[0_0_0_2px_rgba(201,162,75,0.9),0_24px_60px_-24px_rgba(0,0,0,0.7)]"
        variants={{ hidden: { opacity: 0, y: reduce ? 0 : 24 }, show: { opacity: 1, y: 0, transition: { duration: 1.1, ease: EASE } } }}
      >
        {/* The crown's foot sits just over the card's gold edge; it moves with the card. */}
        <motion.span
          aria-hidden
          className="absolute bottom-[calc(100%-5px)] left-1/2 z-10 w-[220px] -translate-x-1/2"
          variants={{
            hidden: reduce ? { opacity: 0 } : { opacity: 0, clipPath: "inset(-20% 50% -20% 50%)" },
            show: { opacity: 1, clipPath: "inset(-20% -10% -20% -10%)", transition: { duration: 1.3, ease: EASE, delay: 0.35 } },
          }}
        >
          <SnCrown className="block w-full" glintAt={2.4} />
        </motion.span>
        <span aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden rounded-[12px]">
          <Sweep on={state === "show"} delay={1.4} every={8} strength={0.8} className="w-1/2 opacity-60" />
        </span>
        <span aria-hidden className="pointer-events-none absolute inset-2.5 rounded-[8px] border border-gold/60" />
        {corners.map((pos, i) => (
          <motion.span key={pos} aria-hidden className={cn("absolute", pos)} variants={corner(0.5 + i * 0.1)}>
            <SapphireLily size={30} />
          </motion.span>
        ))}
        {children}
      </motion.div>
    </motion.div>
  );
}

/**
 * A gallery photo like a film still: a thin bevelled gold frame, and inside it the
 * photo drifts and settles as the page scrolls past (`sn-kenburns` in
 * app/globals.css, driven by the scroll itself). It fades up once on arrival.
 */
export function SnFilmPhoto({ src, alt, delay = 0, className }: { src: string; alt: string; delay?: number; className?: string }) {
  const [ref, state] = useShow<HTMLLIElement>();
  const reduce = useReducedMotion();
  return (
    <motion.li
      ref={ref}
      initial="hidden"
      animate={state}
      className={cn("rounded-[14px] p-[2px] shadow-[0_18px_40px_-18px_rgba(0,0,0,0.8)]", className)}
      style={{ background: "linear-gradient(145deg, #FBE9B0 0%, #C9A24B 30%, #8A6420 55%, #E8C872 80%, #9A7228 100%)" }}
      variants={{ hidden: { opacity: 0, y: reduce ? 0 : 28 }, show: { opacity: 1, y: 0, transition: { duration: 1.1, ease: EASE, delay } } }}
    >
      <div className="relative overflow-hidden rounded-[12px]">
        {/* eslint-disable-next-line @next/next/no-img-element -- host photos come signed from Supabase Storage */}
        <img src={src} alt={alt} loading="lazy" className="sn-kenburns aspect-[3/4] w-full object-cover" />
        <Sweep on={state === "show"} delay={1.4 + delay * 4} every={9} strength={0.5} className="w-1/2 opacity-50" />
      </div>
    </motion.li>
  );
}

/** The share of the pinned scroll a photo rests at the centre, against one glide (1). */
const REEL_HOLD = 0.5;
const REEL_EASE = "cubic-bezier(0.65, 0, 0.35, 1)";

/**
 * Keyframes for a reel of `n` photos, all on one scroll timeline: the track glides
 * one photo left at a time and rests between glides; each photo grows into focus
 * at the centre and leans away, dimmed, at the sides; the blurred backdrop and the
 * dots follow the photo in focus. Written per `n`, so every count gets its rests.
 */
function reelKeyframes(n: number) {
  const total = n * REEL_HOLD + (n - 1);
  const rests = Array.from({ length: n }, (_, k) => {
    const a = (k * (REEL_HOLD + 1)) / total;
    return [a, a + REEL_HOLD / total].map((t) => `${(t * 100).toFixed(3)}%`).join(", ");
  });
  const frames = (name: string, at: (k: number) => string) =>
    `@keyframes ${name} {${rests.map((r, k) => ` ${r} { ${at(k)} animation-timing-function: ${REEL_EASE}; }`).join("")} }`;
  const css = [frames(`sn-reel-${n}-track`, (k) => `transform: translateX(calc(${-k} * (100% + var(--sn-gap))));`)];
  for (let i = 0; i < n; i++) {
    css.push(frames(`sn-reel-${n}-card-${i}`, (k) => {
      const d = i - k;
      if (d === 0) return "transform: none; opacity: 1;";
      if (Math.abs(d) === 1) return `transform: scale(0.8) rotate(${d * 5}deg); opacity: 0.45;`;
      return `transform: scale(0.7) rotate(${Math.sign(d) * 8}deg); opacity: 0;`;
    }));
    css.push(frames(`sn-reel-${n}-bg-${i}`, (k) => `opacity: ${i === k ? 1 : 0};`));
    css.push(frames(`sn-reel-${n}-dot-${i}`, (k) => (i === k ? "transform: scale(1.5); opacity: 1;" : "transform: none; opacity: 0.3;")));
  }
  return css.join("\n");
}

const kf = (name: string) => ({ "--sn-kf": name }) as React.CSSProperties;

/**
 * The gallery as a reel. On browsers with scroll-driven animations the section
 * pins while the guest scrolls: each photo glides in from the right to the centre
 * and rests there, the ones before and after lean dimmed at the sides, and behind
 * them the night fills with a soft, blurred glow of the photo in focus. Everywhere
 * else, and with reduced motion, the photos are a plain column (`.sn-reel*` in
 * app/globals.css). CSS only, so it plays the same in every preview's own scroller.
 */
export function SnPhotoReel({ photos }: { photos: { id: string; src: string; alt: string }[] }) {
  const n = photos.length;
  const name = `sn-reel-${n}`;
  return (
    <div className="sn-reel" style={{ "--sn-n": n } as React.CSSProperties}>
      <style href={name} precedence="default">{reelKeyframes(n)}</style>
      <div className="sn-reel-pin">
        <div aria-hidden className="sn-reel-backdrop">
          {photos.map((p, i) => (
            // eslint-disable-next-line @next/next/no-img-element -- host photos come signed from Supabase Storage
            <img key={p.id} src={p.src} alt="" loading="lazy" data-kf style={kf(`${name}-bg-${i}`)} />
          ))}
          <span className="sn-reel-veil" />
          <SnStars />
        </div>
        <ol className="sn-reel-track" data-kf style={kf(`${name}-track`)}>
          {photos.map((p, i) => (
            <li key={p.id} data-kf style={kf(`${name}-card-${i}`)}>
              <div
                className="rounded-[16px] p-[2px] shadow-[0_26px_50px_-18px_rgba(0,0,0,0.9)]"
                style={{ background: "linear-gradient(145deg, #FBE9B0 0%, #C9A24B 30%, #8A6420 55%, #E8C872 80%, #9A7228 100%)" }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element -- host photos come signed from Supabase Storage */}
                <img src={p.src} alt={p.alt} loading="lazy" className="aspect-[3/4] w-full rounded-[14px] object-cover" />
              </div>
            </li>
          ))}
        </ol>
        <ol aria-hidden className="sn-reel-dots">
          {photos.map((p, i) => <li key={p.id} data-kf style={kf(`${name}-dot-${i}`)} />)}
        </ol>
      </div>
    </div>
  );
}

/**
 * One time in the schedule on a gold line: as it scrolls into view the line
 * grows down to its lily, the lily turns open and glows, and the text comes in.
 */
export function SnScheduleItem({ first, last, accent, from, children }: { first: boolean; last: boolean; accent: string; from?: ScrollFrom; children: React.ReactNode }) {
  const [ref, state] = useShow<HTMLLIElement>();
  const reduce = useReducedMotion();
  return (
    <motion.li ref={ref} initial="hidden" animate={state} className="relative flex gap-4 pb-10 pl-9 last:pb-0">
      {/* The line from the lily above down to this one, then on to the next. */}
      {!first && (
        <motion.span
          aria-hidden
          className="absolute top-0 left-[7px] h-[14px] w-px origin-top"
          style={{ background: accent }}
          variants={{ hidden: { scaleY: reduce ? 1 : 0 }, show: { scaleY: 1, transition: { duration: 0.35, ease: "easeIn" } } }}
        />
      )}
      {!last && (
        <motion.span
          aria-hidden
          className="absolute top-[32px] bottom-0 left-[7px] w-px origin-top"
          style={{ background: `linear-gradient(${accent}, ${accent}99)` }}
          variants={{ hidden: { scaleY: reduce ? 1 : 0 }, show: { scaleY: 1, transition: { duration: 0.9, ease: EASE, delay: 0.45 } } }}
        />
      )}
      {/* A blue water lily as the bullet: it turns open and starts to glow. */}
      <motion.span
        aria-hidden
        className="absolute top-[3px] -left-[8.5px] block"
        variants={{
          hidden: { opacity: 0, scale: reduce ? 1 : 0.3, rotate: reduce ? 0 : -90, filter: "drop-shadow(0 0 0 rgba(232,200,114,0))" },
          show: {
            opacity: 1, scale: 1, rotate: 0, filter: "drop-shadow(0 0 6px rgba(232,200,114,0.55))",
            transition: { duration: 0.9, ease: EASE, delay: 0.3 },
          },
        }}
      >
        <SapphireLily size={32} />
      </motion.span>
      <motion.div
        className="flex min-w-0 grow flex-col"
        variants={{ hidden: { opacity: 0, x: reduce ? 0 : 18 }, show: { opacity: 1, x: 0, transition: { ...SLOW, delay: 0.35 } } }}
      >
        {/* Only the words glide in from `from`; the gold line and the lily stay still, so the line never breaks. */}
        <div data-from={from} className={cn(from && "sn-scroll")}>{children}</div>
      </motion.div>
    </motion.li>
  );
}

/** The first gallery photo in the round gold frame: the frame turns into place, the photo settles inside it. */
export function SnRoundFrame({ src, alt, className }: { src: string; alt: string; className?: string }) {
  const [ref, state] = useShow();
  const reduce = useReducedMotion();
  return (
    <motion.div ref={ref} initial="hidden" animate={state} className={cn("relative aspect-square", className)}>
      <Glow
        on={state === "show"} className="top-[10%] left-[10%] size-[80%] rounded-full"
        boxShadow="0 0 40px 10px rgba(232,200,114,0.35)" low={0.2} high={0.8} duration={4.5} delay={1.2}
      />
      <div className="absolute top-[14%] left-[14%] size-[72%] overflow-hidden rounded-full">
        <motion.img
          src={src} alt={alt} className="size-full object-cover"
          variants={{ hidden: { opacity: 0, scale: reduce ? 1 : 1.18 }, show: { opacity: 1, scale: 1, transition: { duration: 1.6, ease: EASE, delay: 0.2 } } }}
        />
      </div>
      <motion.span
        aria-hidden
        className="pointer-events-none absolute inset-0"
        variants={{
          hidden: reduce ? { opacity: 0 } : { opacity: 0, rotate: -10, scale: 0.9 },
          show: { opacity: 1, rotate: 0, scale: 1, transition: { type: "spring", stiffness: 70, damping: 16 } },
        }}
      >
        <SnRingFrame className="size-full" />
      </motion.span>
    </motion.div>
  );
}

/** Fixed positions so the server and the browser draw the same fireflies. */
const FIREFLIES = Array.from({ length: 8 }, (_, i) => ({
  left: `${8 + ((i * 37) % 84)}%`,
  top: `${10 + ((i * 53) % 75)}%`,
  size: 3 + (i % 3),
  drift: 14 + (i % 4) * 6,
  duration: 4 + (i % 5) * 0.9,
  delay: (i % 6) * 0.7,
}));

/** A few gold fireflies drifting and glowing over a `relative` box; only while it is on screen. */
export function SnFireflies() {
  const ref = useRef<HTMLSpanElement>(null);
  // Off on phones: they are the one effect JavaScript moves on every frame.
  const phone = usePhone();
  const opened = useContext(DoorsOpenContext);
  const inView = useInView(ref, { margin: "100px 0px" });
  const reduce = useReducedMotion();
  if (reduce || phone) return null;
  const on = opened && inView;
  return (
    <span ref={ref} aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {FIREFLIES.map((f, i) => (
        <motion.span
          key={i}
          className="absolute rounded-full"
          style={{ left: f.left, top: f.top, width: f.size, height: f.size, background: "#FFE6A3", boxShadow: "0 0 8px 2px rgba(232,200,114,0.6)" }}
          initial={{ opacity: 0 }}
          animate={on ? {
            opacity: [0, 0.9, 0.2, 0.8, 0],
            transform: ["translate(0px, 0px)", `translate(${f.drift / 3}px, ${-f.drift}px)`, `translate(${-f.drift / 4}px, ${-f.drift * 1.6}px)`],
          } : { opacity: 0 }}
          transition={on ? { duration: f.duration, delay: f.delay, repeat: Infinity, ease: "easeInOut" } : { duration: 0.3 }}
        />
      ))}
    </span>
  );
}

/** Blue water lily petals (this design's flower) drifting down the cover. Fixed values, so server and browser agree. */
const COVER_PETALS = Array.from({ length: 7 }, (_, i) => ({
  src: SAPPHIRE.art(i === 3 ? "lily" : (`lily-petal-${1 + (i % 3)}` as "lily")),
  left: `${6 + ((i * 37) % 86)}%`,
  width: i === 3 ? 34 : 13 + (i % 3) * 4,
  duration: `${17 + (i % 4) * 3}s`,
  delay: `${1.2 + i * 2.3}s`,
  drift: `${(i % 2 ? 1 : -1) * (30 + (i % 3) * 16)}px`,
  turn: `${(i % 2 ? 1 : -1) * (i === 3 ? 90 : 200 + i * 20)}deg`,
}));

/**
 * Lily petals that start drifting down the cover once the doors open, carrying
 * on from the flowers the doors throw out. Plain CSS (`notice-falling` in
 * app/globals.css): off the main thread, and hidden for "reduce motion".
 */
export function SnCoverPetals() {
  const opened = useContext(DoorsOpenContext);
  if (!opened) return null;
  return (
    <span aria-hidden className="sn-cover-petals pointer-events-none absolute inset-0 z-[1] overflow-hidden">
      {COVER_PETALS.map((p, i) => (
        // eslint-disable-next-line @next/next/no-img-element -- tiny decorative cut-outs
        <img
          key={i} src={p.src} alt="" draggable={false} className="notice-falling absolute top-0 max-w-none opacity-0"
          style={{ left: p.left, width: p.width, animationDuration: p.duration, animationDelay: p.delay, "--drift": p.drift, "--turn": p.turn } as React.CSSProperties}
        />
      ))}
    </span>
  );
}

/** Lilies and petals floating up past the closing thanks. Fixed values, so server and browser agree. */
const RISING = Array.from({ length: 5 }, (_, i) => ({
  src: SAPPHIRE.art(i % 2 ? (`lily-petal-${1 + (i % 3)}` as "lily") : "lily"),
  // Down both sides, clear of the words in the middle.
  side: { [i % 2 ? "right" : "left"]: `${4 + ((i * 7) % 16)}%` },
  width: i % 2 ? 16 : 26 + (i % 3) * 4,
  duration: `${11 + (i % 3) * 3}s`,
  delay: `${0.6 + i * 2.1}s`,
  drift: `${(i % 2 ? 1 : -1) * (14 + i * 4)}px`,
}));

/**
 * The closing thanks: lilies and petals float slowly up behind the words, like
 * lotus lanterns on water. Plain CSS (`sn-rising` in app/globals.css): off the
 * main thread, hidden for "reduce motion", and light enough for phones.
 */
export function SnRisingLilies() {
  const opened = useContext(DoorsOpenContext);
  if (!opened) return null;
  // Taller than the thanks block and unclipped here (the page clips its sides), so no lily is cut off.
  return (
    <span aria-hidden className="pointer-events-none absolute inset-x-0 -top-24 -bottom-10">
      {RISING.map((p, i) => (
        // eslint-disable-next-line @next/next/no-img-element -- tiny decorative cut-outs
        <img
          key={i} src={p.src} alt="" draggable={false} className="sn-rising absolute bottom-0 max-w-none opacity-0"
          style={{ ...p.side, width: p.width, animationDuration: p.duration, animationDelay: p.delay, "--drift": p.drift } as React.CSSProperties}
        />
      ))}
    </span>
  );
}

/**
 * The cover's arch: once the doors open the gold edges glow in, the crests close
 * onto the arch from above and below, then float gently; a light crosses the
 * photo every few seconds and a few fireflies drift around it.
 */
export function SnCoverArch({ src, accent }: { src: string; accent: string }) {
  const [ref, state] = useShow(true);
  const reduce = useReducedMotion();
  const on = state === "show";
  // The crown stands on the outer gold line's peak (8 px above the arch); the medallion hangs below its foot.
  const crest = (pos: "top" | "bottom") => (
    <motion.span
      aria-hidden
      className={cn(
        "pointer-events-none absolute left-1/2 z-10 -translate-x-1/2",
        pos === "top" ? "bottom-[calc(100%+2px)] w-[150%]" : "top-[calc(100%+4px)] w-[124%]",
      )}
      initial={{ opacity: 0, y: reduce ? 0 : pos === "top" ? -30 : 30 }}
      animate={on ? { opacity: 1, y: 0 } : undefined}
      transition={{ duration: 1.1, ease: EASE, delay: 0.9 }}
    >
      <Float by={pos === "top" ? 3 : -3} duration={4.5} delay={2} className="w-full">
        {pos === "top" ? <SnCrown className="block w-full" /> : <SnMedallion className="block w-full" />}
      </Float>
    </motion.span>
  );
  return (
    <div ref={ref} className="sn-cover-arch relative mt-24 mb-24 w-[56%]">
      {/* The arch's glow breathes behind it. */}
      <Glow on={on} className="-inset-3 rounded-t-full" boxShadow="0 0 50px 6px rgba(232,200,114,0.35)" low={0.25} high={0.8} duration={4} delay={1.4} />
      <motion.div
        className="relative rounded-t-full border-[1.5px] p-1.5"
        style={{ borderColor: accent }}
        initial={{ opacity: 0, scale: reduce ? 1 : 0.94 }}
        animate={on ? { opacity: 1, scale: 1 } : undefined}
        transition={{ duration: 1.2, ease: EASE, delay: 0.3 }}
      >
        <div className="relative overflow-hidden rounded-t-full">
          <SnCoverPhoto src={src} className="aspect-[3/4] w-full" />
          <Sweep on={on} delay={2.2} every={5} strength={0.7} className="w-1/2 opacity-50" />
        </div>
      </motion.div>
      <motion.span
        aria-hidden
        className="pointer-events-none absolute -inset-2 rounded-t-full border"
        style={{ borderColor: accent }}
        initial={{ opacity: 0, scale: reduce ? 1 : 1.06 }}
        animate={on ? { opacity: 0.4, scale: 1 } : undefined}
        transition={{ duration: 1.2, ease: EASE, delay: 0.6 }}
      />
      {crest("top")}
      {crest("bottom")}
      <span aria-hidden className="pointer-events-none absolute -inset-x-10 inset-y-0">
        <SnFireflies />
      </span>
    </div>
  );
}
