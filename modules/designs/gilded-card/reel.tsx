"use client";

/* eslint-disable @next/next/no-img-element -- static art and photos from Supabase Storage (signed URLs) */
import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion, useMotionValueEvent, useScroll, useSpring, useTransform, type MotionValue } from "motion/react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { toKhmerNumerals } from "@/lib/khmer";
import { GcViewerButton } from "./viewer";
import { BLUSH, NIGHT, NIGHT_DEEP } from "./night";
import { ARCH_GILT, ARCH_H, ARCH_PATH, INNER_PATH, PHOTO, WREATH } from "./wreath";

/** Scroll, in screen heights, that brings the next photo to the front. */
const PER_PHOTO = 0.75;

type Shot = { src: string; alt: string };

/** Rumdul petals drifting down through the dark (x %, delay s, size px, duration s); fixed, so the server and browser agree. */
const PETALS: [number, number, number, number][] = [[12, 0, 9, 15], [30, 5.5, 7, 13], [52, 2.5, 10, 16], [70, 8, 8, 14], [88, 3.8, 7, 15], [42, 10.5, 6, 13]];

/**
 * Gilded Card's gallery as a scene in a film, shot in the opening's own frame.
 * The part locks to the screen and the lights go down: the ivory card fades to
 * the navy night, letterbox bars slide in, rumdul petals drift down through the
 * dark, and the opening's rumdul wreath with its gold arch stands in the middle.
 * While the guest keeps scrolling (Lenis glides the wheel; phones follow the
 * finger) the camera pushes through the photos one by one: each comes forward
 * into the arch out of the dark and a soft focus, holds in a slow drift while a
 * bead of light runs round the arch, then flies out through the wreath past the
 * camera as the next arrives, with a flare of warm light at each cut. At the end
 * the lights come back up and the page moves on. Tap a photo to see it whole
 * (the viewer).
 *
 * Locking needs the window to be what scrolls. In a preview (a phone frame that
 * scrolls itself), for "reduce motion" and for a single photo, `fallback` (the
 * prints laid on the card) is shown instead.
 */
export function GcFilm({ photos, fallback }: { photos: Shot[]; fallback: ReactNode }) {
  const probe = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [film, setFilm] = useState(false);
  useEffect(() => {
    // Deferred a tick, so the first paint matches the server's (the prints).
    const t = setTimeout(() => setFilm(!reduce && photos.length > 1 && scrollsWithWindow(probe.current)));
    return () => clearTimeout(t);
  }, [reduce, photos.length]);
  if (!film) return <div ref={probe}>{fallback}</div>;
  return <Film photos={photos} />;
}

function Film({ photos }: { photos: Shot[] }) {
  const track = useRef<HTMLDivElement>(null);
  const n = photos.length;
  // Played in slow motion behind the scroll: a spring, so a flick of the wheel still glides.
  const raw = useScroll({ target: track, offset: ["start start", "end end"] }).scrollYProgress;
  const progress = useSpring(raw, { stiffness: 55, damping: 20, mass: 0.7, restDelta: 0.0005 });
  // A short hold on the first and last photo, so neither flicks past.
  const pos = useTransform(progress, [0.07, 0.93], [0, n - 1], { clamp: true });
  const thread = useTransform(progress, [0.07, 0.93], [0, 1], { clamp: true });
  // The lights go down as the part locks, and come back up as it lets go.
  const lights = useSpring(useScroll({ target: track, offset: ["start 55%", "end 45%"] }).scrollYProgress, { stiffness: 70, damping: 22 });
  const dark = useTransform(lights, [0, 0.12, 0.88, 1], [0, 1, 1, 0]);
  // The wreath comes up out of the dark with the lights, a little small, and settles.
  const wreathScale = useTransform(lights, [0, 0.14, 0.86, 1], [0.9, 1, 1, 0.94]);
  // A flare of warm light at each cut, strongest halfway between two photos.
  const flare = useTransform(pos, (v) => {
    const f = v - Math.floor(v);
    return Math.max(0, 1 - Math.abs(f - 0.5) * 2.4) * 0.8;
  });
  const flareX = useTransform(pos, (v) => `${(v - Math.floor(v)) * 140 - 70}%`);
  const [active, setActive] = useState(0);
  useMotionValueEvent(pos, "change", (v) => setActive(Math.round(v)));

  return (
    <div ref={track} className="relative -mx-6" style={{ height: `${100 + (n - 1) * PER_PHOTO * 100}svh` }}>
      <div className="sticky top-0 flex h-[100svh] flex-col items-center justify-center overflow-clip pb-[84px]">
        {/* The house lights: the night fades in over the card, the photo in front glowing softly behind the film,
            and rumdul petals drifting down through the dark. */}
        <motion.div aria-hidden className="pointer-events-none absolute inset-0" style={{ opacity: dark }}>
          <div className="absolute inset-0" style={{ background: `radial-gradient(ellipse 90% 70% at 50% 42%, #2A3757, ${NIGHT} 55%, ${NIGHT_DEEP})` }} />
          <div className="absolute inset-0 opacity-40 [mask-image:radial-gradient(ellipse_70%_55%_at_50%_45%,black_20%,transparent_75%)]">
            {photos.map((p, i) => (
              <Glow key={p.src + i} src={p.src} index={i} pos={pos} />
            ))}
          </div>
          <div className="gc-grain absolute inset-0" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_70%_at_50%_45%,transparent_50%,rgba(5,8,18,0.65))]" />
          {PETALS.map(([x, delay, size, duration], i) => (
            <span
              key={i}
              className="gc-petal absolute top-0 rounded-[70%_30%_70%_30%] shadow-[0_2px_4px_rgba(0,0,0,0.35)]"
              style={{ left: `${x}%`, width: size, height: size * 0.7, background: "linear-gradient(135deg, #FFF8E4, #EAD9A8 70%, #CDBB84)", animationDelay: `${delay}s`, animationDuration: `${duration}s` }}
            />
          ))}
        </motion.div>

        {/* The stage: the opening's wreath (3 : 4), the photos in its arch. Nothing here makes a stacking context,
            so a photo flying out (z 60) passes in front of the wreath (z 55) and the one in the arch (z 50) behind it. */}
        <div
          role="group"
          aria-label="រូបភាព · Photos"
          className="relative aspect-[3/4]"
          style={{ width: "min(94%, calc(min(64svh, 520px) * 0.75))" }}
        >
          <div className="absolute" style={PHOTO}>
            {photos.map((p, i) => (
              <Print key={p.src + i} shot={p} index={i} pos={pos} front={i === active} />
            ))}
            {/* The gold line round the arch, and a bead of light that runs round it each time a photo lands. */}
            <svg aria-hidden className="pointer-events-none absolute inset-0 z-[52] overflow-visible" viewBox={`0 0 100 ${ARCH_H}`} preserveAspectRatio="none">
              <defs>
                <linearGradient id="gc-film-gilt" x1="0" y1="0" x2="1" y2="1">
                  {ARCH_GILT.map(([o, c]) => <stop key={o} offset={o} stopColor={c} />)}
                </linearGradient>
              </defs>
              <path d={ARCH_PATH} fill="none" stroke="url(#gc-film-gilt)" strokeWidth="2.6" vectorEffect="non-scaling-stroke" />
              <path d={INNER_PATH} fill="none" stroke="#F3DFA8" strokeOpacity="0.6" strokeWidth="0.9" vectorEffect="non-scaling-stroke" />
              <motion.path
                key={active}
                d={ARCH_PATH}
                pathLength={1}
                fill="none"
                stroke="#FFF6DC"
                strokeWidth="3.4"
                strokeLinecap="round"
                strokeDasharray="0.08 0.92"
                vectorEffect="non-scaling-stroke"
                className="[filter:drop-shadow(0_0_5px_rgba(255,236,190,0.95))]"
                initial={{ strokeDashoffset: 0, opacity: 0 }}
                animate={{ strokeDashoffset: -1, opacity: [0, 1, 1, 0] }}
                transition={{ duration: 2.2, ease: "easeInOut", delay: 0.35 }}
              />
            </svg>
          </div>
          {/* The rumdul round the arch, coming up out of the dark with the lights, then breathing. */}
          <motion.div aria-hidden className="pointer-events-none absolute inset-0 z-[55]" style={{ opacity: dark, scale: wreathScale }}>
            <img src={WREATH} alt="" draggable={false} className="gc-breathe size-full object-contain select-none [filter:drop-shadow(0_12px_18px_rgba(0,0,0,0.5))]" />
          </motion.div>
        </div>

        {/* Frame number and the gold thread of the reel. */}
        <motion.div className="relative mt-4 flex w-[min(62%,260px)] items-center gap-3" style={{ opacity: dark }}>
          <span className="min-w-[3.4rem] text-right font-serif text-[14px] text-[#F3DFA8] tabular-nums" aria-live="polite">
            <span lang="km">{toKhmerNumerals(String(active + 1).padStart(2, "0"))} / {toKhmerNumerals(String(n).padStart(2, "0"))}</span>
            <span lang="en">{String(active + 1).padStart(2, "0")} / {String(n).padStart(2, "0")}</span>
          </span>
          <span className="relative h-px grow bg-[#B08D3C]/40">
            <motion.span className="absolute inset-0 origin-left" style={{ scaleX: thread, background: "linear-gradient(90deg, #B08D3C, #F3DFA8)" }} />
          </span>
        </motion.div>
        <motion.p className="relative mt-2.5 text-center text-[#E9CF8E]/70" style={{ opacity: dark }}>
          <span lang="km" className="text-[12px] leading-[1.8]">រំកិលចុះ ដើម្បីមើលរូបបន្ទាប់ · ចុចលើរូបដើម្បីពង្រីក</span>
          <span lang="en" className="text-[11px] tracking-wide">Keep scrolling for the next photo · Tap to enlarge</span>
        </motion.p>

        {/* Letterbox bars slide in as the lights go down, like the frame of a film, and out as they come up. */}
        {(["top-0 origin-top", "bottom-0 origin-bottom"] as const).map((edge) => (
          <motion.span
            key={edge}
            aria-hidden
            className={`pointer-events-none absolute inset-x-0 z-[65] h-[7svh] ${edge}`}
            style={{ scaleY: dark, background: "#070B16", boxShadow: "0 0 24px rgba(5,8,18,0.7)" }}
          />
        ))}

        {/* The flare at each cut. */}
        <motion.div
          aria-hidden
          className="pointer-events-none absolute inset-0 z-[70] mix-blend-screen"
          style={{
            opacity: flare,
            x: flareX,
            background: `radial-gradient(ellipse 40% 65% at 50% 45%, rgba(255,226,170,0.85), ${BLUSH}55 45%, transparent 75%)`,
          }}
        />
      </div>
    </div>
  );
}

/**
 * One photo in the wreath's arch, placed by how far it is from the front (`d`):
 * those still to come wait behind, small, dim and out of focus; the one in front
 * is sharp and lit; the one just shown grows and blurs as it flies out through
 * the wreath past the camera.
 */
function Print({ shot, index, pos, front }: { shot: Shot; index: number; pos: MotionValue<number>; front: boolean }) {
  const d = useTransform(pos, (v) => index - v);
  const scale = useTransform(d, (v) => (v >= 0 ? 1 - Math.min(v, 2) * 0.14 : 1 + -v * 0.55));
  const y = useTransform(d, (v) => (v >= 0 ? `${-Math.min(v, 2) * 12}%` : `${-v * 18}%`));
  const rotateX = useTransform(d, (v) => (v >= 0 ? Math.min(v, 1) * 10 : v * 14));
  const opacity = useTransform(d, (v) => (v >= 0 ? Math.max(0, 1 - Math.max(0, v - 0.15) * 0.6) : Math.max(0, 1 + v * 1.4)));
  const filter = useTransform(d, (v) => {
    const a = Math.min(Math.abs(v), 1.5);
    return `blur(${(a * (v >= 0 ? 4 : 8)).toFixed(2)}px) brightness(${(v >= 0 ? 1 - a * 0.4 : 1 + a * 0.3).toFixed(3)})`;
  });
  const zIndex = useTransform(d, (v) => (v < -0.02 ? 60 : 50 - Math.round(v * 10)));
  const visibility = useTransform(d, (v) => (v > 2.6 || v < -0.9 ? "hidden" : "visible"));
  // Light running across the photo as it reaches the front.
  const glintX = useTransform(d, [-0.5, 0.5], ["170%", "-170%"]);
  const glint = useTransform(d, [-0.5, -0.15, 0, 0.15, 0.5], [0, 0.7, 0.4, 0.7, 0]);
  return (
    <motion.div
      aria-hidden={!front}
      className="absolute inset-0 will-change-transform"
      style={{ scale, y, rotateX, opacity, filter, zIndex, visibility, transformOrigin: "50% 60%", transformPerspective: 1000 }}
    >
      <GcViewerButton index={index} tabIndex={front ? 0 : -1} className="h-full">
        {/* The photo under the arch, as in the opening; the arch's gold line is drawn over the one in front. */}
        <span className="relative block h-full overflow-clip rounded-t-[999px] rounded-b-[3px] bg-[#121A2E] shadow-[0_0_0_1px_rgba(233,207,142,0.55),0_30px_60px_-18px_rgba(0,0,0,0.75)]">
          <img src={shot.src} alt={shot.alt} loading="lazy" draggable={false} className={`block h-full w-full object-cover object-[50%_25%] ${front ? "gc-kenburns" : ""}`} />
          <span aria-hidden className="absolute inset-0 shadow-[inset_0_0_30px_rgba(10,14,28,0.5)]" />
          <motion.span aria-hidden className="pointer-events-none absolute inset-0 block overflow-clip" style={{ opacity: glint }}>
            <motion.span
              className="absolute inset-y-0 -left-1/4 block w-1/2 skew-x-[-14deg] bg-[linear-gradient(90deg,transparent,rgba(255,250,232,0.6),transparent)]"
              style={{ x: glintX }}
            />
          </motion.span>
        </span>
      </GcViewerButton>
    </motion.div>
  );
}

/** The photo in front, soft and wide, glowing behind the film; one dissolves into the next. */
function Glow({ src, index, pos }: { src: string; index: number; pos: MotionValue<number> }) {
  const opacity = useTransform(pos, (v) => Math.max(0, 1 - Math.abs(index - v)));
  return <motion.img src={src} alt="" draggable={false} loading="lazy" className="absolute inset-0 size-full scale-125 object-cover blur-2xl" style={{ opacity }} />;
}

/** True when no box between `el` and the page scrolls on its own (so the window does, and sticky locks to the screen). */
function scrollsWithWindow(el: HTMLElement | null) {
  for (let node = el?.parentElement; node && node !== document.body; node = node.parentElement) {
    const { overflowY } = getComputedStyle(node);
    if (overflowY === "auto" || overflowY === "scroll") return false;
  }
  return !!el;
}
