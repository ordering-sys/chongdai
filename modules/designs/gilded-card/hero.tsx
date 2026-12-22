"use client";

/* eslint-disable @next/next/no-img-element -- static art and Supabase Storage photos (signed URLs) */
import { useContext, useRef } from "react";
import { motion, useScroll, useTransform, type TargetAndTransition, type Transition } from "motion/react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { eventType } from "@/lib/event-types";
import { formatEnglishDate, formatKhmerDate } from "@/lib/khmer";
import type { EventType } from "@/lib/event-types";
import { DoorsOpenContext } from "@/modules/guest/components/reveal";
import { GcSilkBand } from "./silk";
import { BLUSH } from "./night";
import { ARCH_CENTRE, ARCH_GILT, ARCH_H, ARCH_PATH, INNER_PATH, PHOTO, TWINKLES, WREATH, WREATH_WIDTH } from "./wreath";
import { GcViewerButton } from "./viewer";

const EASE = [0.16, 1, 0.3, 1] as const;
const GOLD = "#B08D3C";
const LIGHT = "#E9CF8E";
const IVORY = "#FBF7EE";
const WIPE_FROM = { clipPath: "inset(-20% 100% -20% 0)", filter: "blur(6px)", opacity: 0.4 };
const WIPE_IN = { clipPath: "inset(-20% 0% -20% 0)", filter: "blur(0px)", opacity: 1 };
const WIPE = { duration: 2.4, ease: [0.45, 0, 0.2, 1], delay: 2.6 } as const;
/** The frame (wreath and arch) is in place behind the doors before they start to swing at 0.6 s. */
const FRAME_IN = { duration: 0.3, delay: 0.15 } as const;
/** When the doors' own floating wreath has handed over to this one (./DoorsArt) and light first runs across the flowers. */
const CLEAR = 3.4;
/**
 * The wreath art's arch is a little right of the picture's middle (ARCH_CENTRE); the frame is moved left by
 * the difference so the arch, and the photo in it, stand in the middle of the page over the names, and exactly
 * where the doors put it (on their seam).
 */
const ARCH_SHIFT = `${(0.5 - ARCH_CENTRE) * 100}% 0`;


/**
 * The opening shot after the doors, laid out like a film poster: on the night,
 * under a band of Khmer silk, the couple's photo stands under an arch with a
 * gold line round it, framed by sprays of fresh rumdul; below it, their names
 * large and the date in gold. It plays on from the doors like one shot: the doors
 * carry this same wreath and arch in the same place, so the frame is already
 * standing behind them and stays put as they swing away (a match cut), while
 * inside it the photo is uncovered from the foot up as the camera pulls back
 * onto it. Then light runs across the flowers as they come clear, they breathe
 * and twinkle, and the names are revealed by a sweep of light. Scrolling on, the
 * scene drifts back and dims like a cut.
 */
export function GildedHero({ names, date, eventType: type, photo }: {
  names: { groomEn: string; brideEn: string; groomKm: string; brideKm: string };
  date: string;
  eventType: EventType;
  photo?: string;
}) {
  const opened = useContext(DoorsOpenContext);
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  // As the guest scrolls away, the scene recedes: the arch drifts up and back, and dims.
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const recede = useTransform(scrollYProgress, [0, 1], [1, 0.9]);
  const lift = useTransform(scrollYProgress, [0, 1], ["0%", "-12%"]);
  const fade = useTransform(scrollYProgress, [0.35, 1], [1, 0.25]);
  const photoY = useTransform(scrollYProgress, [0, 1], ["0%", "-5%"]);
  // Starts from `hidden` and plays to `show` once the doors open; only a fade for "reduce motion".
  const play = (show: TargetAndTransition, hidden: TargetAndTransition, transition: Transition) => ({
    initial: reduce ? { opacity: 0 } : hidden,
    animate: opened ? show : undefined,
    transition: reduce ? { duration: 0.6 } : transition,
  });
  const heading = eventType(type);

  return (
    <div ref={ref} className="relative -mx-3 -mt-3 flex min-h-[calc(100svh-76px)] flex-col items-center pb-6">
      <GcSilkBand />
      {/* A pool of warm light behind the arch, and slow rays turning in it. */}
      <motion.span aria-hidden className="pointer-events-none absolute inset-x-0 top-6 h-[78%]" {...play({ opacity: 1 }, { opacity: 0 }, { duration: 3, delay: 0.6 })}>
        <span className="absolute inset-0" style={{ background: "radial-gradient(ellipse 55% 50% at 50% 45%, rgba(246,223,164,0.28), transparent 70%)" }} />
        <span className="gc-rays absolute top-[45%] left-1/2 size-[150%] -translate-x-1/2 -translate-y-1/2 opacity-40 [mask-image:radial-gradient(circle,black_10%,transparent_55%)]"
          style={{ background: "repeating-conic-gradient(from 0deg, rgba(246,223,164,0.35) 0deg 4deg, transparent 4deg 18deg)" }} />
      </motion.span>

      <motion.div className="relative mt-4" style={reduce ? { width: WREATH_WIDTH, translate: ARCH_SHIFT } : { width: WREATH_WIDTH, translate: ARCH_SHIFT, scale: recede, y: lift, opacity: fade }}>
        <div className="relative aspect-[3/4]">
          {/* The photo, under an arch: it is uncovered from the foot up like a curtain rising, as the camera pulls
              back onto it out of a soft focus; then it holds in a slow drift. */}
          {photo && (
            <motion.div
              className="absolute overflow-clip rounded-t-[999px] rounded-b-[3px] bg-[#121A2E] shadow-[0_24px_50px_-12px_rgba(0,0,0,0.7)]"
              style={PHOTO}
              {...play({ clipPath: "inset(0% 0% 0% 0%)" }, { clipPath: "inset(100% 0% 0% 0%)" }, { duration: 2.6, ease: [0.65, 0, 0.25, 1], delay: 0.3 })}
            >
              {/* Tapping the photo opens the viewer (./viewer) on it, the first of the gallery. */}
              <GcViewerButton index={0} inset className="absolute inset-0 h-full">
              <motion.span className="absolute inset-0 block" style={reduce ? undefined : { y: photoY }}>
                <span className="gc-kenburns absolute inset-0 block">
                  <motion.img
                    src={photo}
                    alt=""
                    draggable={false}
                    className="absolute inset-x-0 top-0 h-[106%] w-full object-cover object-top"
                    {...play(
                      { scale: 1, filter: "blur(0px) brightness(1)" },
                      { scale: 1.3, filter: "blur(10px) brightness(0.5)" },
                      { duration: 3.6, ease: EASE, delay: 0.3 },
                    )}
                  />
                </span>
              </motion.span>
              <span aria-hidden className="absolute inset-0 shadow-[inset_0_0_30px_rgba(10,14,28,0.5)]" />
              </GcViewerButton>
            </motion.div>
          )}
          {/* The gold line round the arch and a finer rule inside it, standing behind the doors in the same place as
              theirs; once the doors are clear, a bead of light runs round it now and then. */}
          <svg aria-hidden className="pointer-events-none absolute overflow-visible" style={PHOTO} viewBox={`0 0 100 ${ARCH_H}`} preserveAspectRatio="none">
            <defs>
              <linearGradient id="gc-hero-gilt" x1="0" y1="0" x2="1" y2="1">
                {ARCH_GILT.map(([o, c]) => <stop key={o} offset={o} stopColor={c} />)}
              </linearGradient>
            </defs>
            <motion.path d={ARCH_PATH} fill="none" stroke="url(#gc-hero-gilt)" strokeWidth="2.6" vectorEffect="non-scaling-stroke"
              {...play({ opacity: 1 }, { opacity: 0 }, FRAME_IN)} />
            <motion.path d={INNER_PATH} fill="none" stroke="#F3DFA8" strokeOpacity="0.75" strokeWidth="0.9" vectorEffect="non-scaling-stroke"
              {...play({ opacity: 1 }, { opacity: 0 }, FRAME_IN)} />
            {!reduce && (
              <motion.path d={ARCH_PATH} fill="none" stroke="#FFF6DC" strokeWidth="3.4" strokeLinecap="round" vectorEffect="non-scaling-stroke"
                pathLength={1} strokeDasharray="0.06 0.94" className="[filter:drop-shadow(0_0_4px_rgba(255,236,190,0.95))]"
                initial={{ strokeDashoffset: 0, opacity: 0 }}
                animate={opened ? { strokeDashoffset: [0, -1], opacity: [0, 1, 1, 0] } : undefined}
                transition={{ duration: 3.4, ease: "easeInOut", delay: CLEAR + 1.2, repeat: Infinity, repeatDelay: 5 }} />
            )}
          </svg>
          {/* The rumdul, standing behind the doors where theirs were, so the flowers seem to stay as the doors swing
              away. As they come clear, a band of light runs across them (masked to the flowers themselves, like light
              catching a real wreath) and now and then again; they breathe, and points of light twinkle in them. */}
          <motion.div aria-hidden className="pointer-events-none absolute inset-0" {...play({ opacity: 1 }, { opacity: 0 }, FRAME_IN)}>
            <div className="gc-breathe absolute inset-0">
              <img src={WREATH} alt="" draggable={false} className="size-full object-contain select-none [filter:drop-shadow(0_12px_18px_rgba(0,0,0,0.5))]" />
              {!reduce && (
                <span className="absolute inset-0 overflow-hidden mix-blend-screen" style={{ mask: `url(${WREATH}) center / contain no-repeat` }}>
                  <motion.span
                    className="absolute -inset-y-1/4 -left-full w-full -skew-x-12"
                    style={{ background: "linear-gradient(90deg, transparent, rgba(255,240,200,0.3) 50%, transparent)" }}
                    initial={{ x: "0%" }}
                    animate={opened ? { x: ["0%", "300%"] } : undefined}
                    transition={{ duration: 2.2, ease: [0.45, 0, 0.2, 1], delay: CLEAR, repeat: Infinity, repeatDelay: 9 }}
                  />
                </span>
              )}
            </div>
            {!reduce && TWINKLES.map(([x, y, d], k) => (
              <motion.span
                key={k}
                className="absolute size-1.5 rounded-full bg-[#FFF3D0] shadow-[0_0_8px_3px_rgba(255,236,190,0.8)]"
                style={{ left: `${x}%`, top: `${y}%` }}
                initial={{ opacity: 0, scale: 0.4 }}
                animate={opened ? { opacity: [0, 1, 0], scale: [0.4, 1.2, 0.4] } : undefined}
                transition={{ duration: 2.2, ease: "easeInOut", delay: CLEAR + 0.6 + d, repeat: Infinity, repeatDelay: 4.5 + d }}
              />
            ))}
          </motion.div>
        </div>
      </motion.div>

      {/* The title block, like the credits on a poster. */}
      <div className="relative mt-5 flex flex-col items-center px-6 text-center">
        <motion.span className="flex items-center gap-2.5" style={{ color: LIGHT }} {...play({ opacity: 1, y: 0 }, { opacity: 0, y: 12 }, { duration: 1.4, ease: EASE, delay: 2 })}>
          <span aria-hidden className="size-[5px] rotate-45" style={{ background: BLUSH, boxShadow: `0 0 0 1px ${GOLD}` }} />
          <span lang="km" className="font-moul text-[13px] leading-[1.9] tracking-wide">{heading.headingKm}</span>
          <span lang="en" className="text-[10.5px] tracking-[0.36em] uppercase">{heading.headingEn}</span>
          <span aria-hidden className="size-[5px] rotate-45" style={{ background: BLUSH, boxShadow: `0 0 0 1px ${GOLD}` }} />
        </motion.span>
        {/* The names, revealed like a film title: a sweep of light uncovers them from left to right, out of a soft focus.
            Both languages play together when the doors open, so switching language later shows them at once. */}
        <h1 className="mt-1.5" style={{ color: IVORY }}>
          <motion.span lang="en" className="block font-serif text-[clamp(30px,9vw,40px)] leading-[1.15] font-medium [text-shadow:0_4px_18px_rgba(0,0,0,0.5)]" {...play(WIPE_IN, WIPE_FROM, WIPE)}>
            {names.groomEn} <span className="font-normal italic" style={{ color: LIGHT }}>&amp;</span> {names.brideEn}
          </motion.span>
          <motion.span lang="km" className="block font-moul text-[clamp(19px,5.6vw,24px)] leading-[1.9] [text-shadow:0_4px_18px_rgba(0,0,0,0.5)]" {...play(WIPE_IN, WIPE_FROM, WIPE)}>
            {names.groomKm} <span className="font-serif text-[1.15em] italic" style={{ color: LIGHT }}>&amp;</span> {names.brideKm}
          </motion.span>
        </h1>
        <motion.span className="mt-1 flex items-center gap-3" style={{ color: LIGHT }} {...play({ opacity: 1, y: 0 }, { opacity: 0, y: 12 }, { duration: 1.4, ease: EASE, delay: 3 })}>
          <span aria-hidden className="h-px w-8" style={{ background: `linear-gradient(to left, ${GOLD}, transparent)` }} />
          <span lang="km" className="text-[13.5px] leading-[1.8] font-semibold">{formatKhmerDate(date)}</span>
          <span lang="en" className="text-[11px] tracking-[0.18em] whitespace-nowrap uppercase">{formatEnglishDate(date)}</span>
          <span aria-hidden className="h-px w-8" style={{ background: `linear-gradient(to right, ${GOLD}, transparent)` }} />
        </motion.span>
      </div>
    </div>
  );
}
