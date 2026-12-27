"use client";

import { Fragment, useContext, useEffect, useId, useRef } from "react";
import { motion, type TargetAndTransition, type Transition } from "motion/react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { eventType } from "@/lib/event-types";
import { formatEnglishDate, formatKhmerDate } from "@/lib/khmer";
import type { EventType } from "@/lib/event-types";
import { DoorsOpenContext } from "@/modules/guest/components/reveal";
import { GcSilkBand } from "./silk";
import { BLUSH } from "./night";
import { onPage, scrollsWithWindow, useScene } from "./scene";
import { ARCH_GILT, ARCH_H, ARCH_PATH, INNER_PATH, PHOTO, WREATH, WREATH_WIDTH } from "./wreath";
import { GcViewerButton } from "./viewer";
import "./scene.css";

const EASE = [0.16, 1, 0.3, 1] as const;
const GOLD = "#B08D3C";
const LIGHT = "#E9CF8E";
const IVORY = "#FBF7EE";
/** The frame is in place behind the doors before they start to swing, at 0.9 s (./Doors). */
const FRAME_IN = { duration: 0.3, delay: 0.15 } as const;

/**
 * The Rumdul Arch. The doors carry this same wreath and arch in the same place, so when they
 * swing away the frame is already standing there: the photograph is uncovered in it, one
 * warm light goes round it, and the names settle below. All of that plays once, on the tap;
 * after it the scene is still, and only the scroll moves it (./scene.css, `.gc-hero`).
 *
 * Without a photograph the names and the date stand inside the arch instead.
 */
export function GildedHero({ names, date, eventType: type, photo }: {
  names: { groomEn: string; brideEn: string; groomKm: string; brideKm: string };
  date: string;
  eventType: EventType;
  photo?: string;
}) {
  const opened = useContext(DoorsOpenContext);
  const reduce = useReducedMotion();
  const ref = useScene({ from: [0, 0], to: [1, 0], name: "--away" });
  // Starts from `hidden` and plays to `show` once the doors open; only a fade for "reduce motion".
  const play = (show: TargetAndTransition, hidden: TargetAndTransition, transition: Transition) => ({
    initial: reduce ? { opacity: 0 } : hidden,
    animate: opened ? { opacity: 1, ...show } : undefined,
    transition: reduce ? { duration: 0.6 } : transition,
  });
  const settle = (delay: number) => play({ opacity: 1, y: 0 }, { opacity: 0, y: 12 }, { duration: 0.9, ease: EASE, delay });
  const heading = eventType(type);
  const pair = (a: string, b: string, and: string, inside: boolean) => (
    <>{a}{a && b && <span className={inside ? "block leading-[1.1]" : undefined}> <span className={and} style={{ color: LIGHT }}>&amp;</span> </span>}{b}</>
  );

  // `inside`: held by the arch (no photograph), so narrow, with the names one above the other.
  const title = (inside: boolean) => (
    <>
      <motion.span className="flex items-center gap-2.5" style={{ color: LIGHT }} {...settle(1.7)}>
        {!inside && <Diamond />}
        <span lang="km" className="font-moul text-[13px] leading-[1.9] tracking-wide">{heading.headingKm}</span>
        <span lang="en" className={`text-[10.5px] uppercase ${inside ? "tracking-[0.12em]" : "tracking-[0.36em]"}`}>{heading.headingEn}</span>
        {!inside && <Diamond />}
      </motion.span>
      <motion.h1 className="mt-1.5 max-w-full break-words" style={{ color: IVORY }} {...settle(1.9)}>
        <span lang="en" className={`block font-serif leading-[1.15] font-medium [text-shadow:0_4px_18px_rgba(0,0,0,0.5)] ${inside ? "text-[clamp(25px,7.4vw,34px)]" : "text-[clamp(30px,9vw,40px)]"}`}>
          {pair(names.groomEn, names.brideEn, "font-normal italic", inside)}
        </span>
        <span lang="km" className="block font-moul text-[clamp(19px,5.6vw,24px)] leading-[1.9] [text-shadow:0_4px_18px_rgba(0,0,0,0.5)]">
          {pair(names.groomKm, names.brideKm, "font-serif text-[1.15em] italic", inside)}
        </span>
      </motion.h1>
      {date && (
        <motion.span className={inside ? "mt-2 block text-balance" : "mt-1 flex items-center gap-3"} style={{ color: LIGHT }} {...settle(2.1)}>
          {!inside && <span aria-hidden className="h-px w-8" style={{ background: `linear-gradient(to left, ${GOLD}, transparent)` }} />}
          <span lang="km" className="text-[13.5px] leading-[1.8] font-semibold">{formatKhmerDate(date).split(" ").map((word, i) => <Fragment key={i}>{i > 0 && " "}<span className="inline-block">{word}</span></Fragment>)}</span>
          <span lang="en" className={inside ? "font-serif text-[15px] leading-[1.5]" : "text-[11px] tracking-[0.18em] whitespace-nowrap uppercase"}>{formatEnglishDate(date)}</span>
          {!inside && <span aria-hidden className="h-px w-8" style={{ background: `linear-gradient(to right, ${GOLD}, transparent)` }} />}
        </motion.span>
      )}
    </>
  );

  return (
    <div ref={ref} className="gc-hero relative flex min-h-[calc(100svh-76px)] flex-col items-center pb-6">
      <div aria-hidden className="gc-hero-silk"><GcSilkBand /></div>
      <div className="gc-hero-frame relative mt-4" style={{ width: WREATH_WIDTH }}>
        <div className="relative aspect-[3/4]">
          {photo ? (
            <motion.div
              className="absolute overflow-clip rounded-t-[999px] rounded-b-[3px] bg-[#121A2E] shadow-[0_24px_50px_-12px_rgba(0,0,0,0.7)]"
              style={PHOTO}
              {...play({ clipPath: "inset(0% 0% 0% 0%)" }, { clipPath: "inset(100% 0% 0% 0%)" }, { duration: 1.4, ease: [0.6, 0, 0.25, 1], delay: 0.95 })}
            >
              {/* Tapping the photo opens the viewer (./viewer) on it, the first of the gallery. */}
              <GcViewerButton index={0} inset className="absolute inset-0 h-full">
                <motion.img
                  src={photo}
                  alt=""
                  draggable={false}
                  className="absolute inset-0 size-full object-cover object-top"
                  {...play({ scale: 1 }, { scale: 1.08 }, { duration: 1.5, ease: [0.3, 0, 0.2, 1], delay: 0.9 })}
                />
              </GcViewerButton>
            </motion.div>
          ) : (
            <div className="gc-hero-inside absolute flex flex-col items-center justify-center rounded-t-[999px] px-[13%] pt-[10%] text-center" style={{ ...PHOTO, background: "linear-gradient(180deg, rgba(13,19,36,0.75), rgba(27,37,64,0.6))" }}>{title(true)}</div>
          )}
          <Arch {...play({ opacity: 1 }, { opacity: 0 }, FRAME_IN)} />
          <motion.img aria-hidden src={WREATH} alt="" draggable={false} className="pointer-events-none absolute inset-0 size-full object-contain select-none [filter:drop-shadow(0_12px_18px_rgba(0,0,0,0.5))]" {...play({ opacity: 1 }, { opacity: 0 }, FRAME_IN)} />
          {!reduce && <SecondGlint />}
        </div>
      </div>
      {/* The title block, like the credits on a poster. */}
      <div className={`gc-hero-title relative mt-5 w-full flex-col items-center px-6 text-center ${photo ? "flex" : "gc-hero-beside"}`}>{title(false)}</div>
    </div>
  );
}

/** The gold line round the arch and a finer rule inside it, in the same place as the doors'. */
function Arch(props: React.ComponentProps<typeof motion.span>) {
  const id = "gcgilt" + useId().replace(/[^a-zA-Z0-9_-]/g, "");
  return (
    <motion.span aria-hidden className="pointer-events-none absolute" style={PHOTO} {...props}>
      <svg className="absolute inset-0 size-full overflow-visible" viewBox={`0 0 100 ${ARCH_H}`} preserveAspectRatio="none">
        <defs>
          <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
            {ARCH_GILT.map(([o, c]) => <stop key={o} offset={o} stopColor={c} />)}
          </linearGradient>
        </defs>
        <path d={ARCH_PATH} fill="none" stroke={`url(#${id})`} strokeWidth="2.6" vectorEffect="non-scaling-stroke" />
        <path d={INNER_PATH} fill="none" stroke="#F3DFA8" strokeOpacity="0.75" strokeWidth="0.9" vectorEffect="non-scaling-stroke" />
      </svg>
    </motion.span>
  );
}

/** How near the page's foot (in screens) counts as having seen the closing seal, and how near its top (px) as being back. */
const SEEN_THE_END = 0.3;
const BACK = 40;

/**
 * The Second Glint: a guest who has read to the closing seal and comes all the way back finds
 * the arch catching the light once, for 650 ms. It takes another full reading to see it again.
 */
function SecondGlint() {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || !scrollsWithWindow(el)) return;
    let armed = false;
    return onPage(({ y, max, height }) => {
      if (max > height && y >= max - height * SEEN_THE_END) armed = true;
      else if (armed && y <= BACK) {
        armed = false;
        return () => {
          el.animate(
            { opacity: [0, 1, 1, 0], maskPosition: ["100% 0%", "70% 30%", "30% 70%", "0% 100%"] },
            { duration: 650, easing: "ease-in-out" },
          );
        };
      }
    });
  }, []);
  return (
    <span ref={ref} aria-hidden className="gc-glint pointer-events-none absolute" style={{ left: "14%", right: "14%", top: "9%", bottom: "4%" }}>
      <svg className="absolute overflow-visible" style={{ left: "4.17%", top: "3.45%", width: "91.66%", height: "93.1%" }} viewBox={`0 0 100 ${ARCH_H}`} preserveAspectRatio="none">
        <path d={ARCH_PATH} fill="none" stroke="#FFF8E2" strokeWidth="3.6" vectorEffect="non-scaling-stroke" className="[filter:drop-shadow(0_0_4px_rgba(255,236,190,0.95))]" />
        <path d={INNER_PATH} fill="none" stroke="#FFF8E2" strokeWidth="1.2" vectorEffect="non-scaling-stroke" />
      </svg>
    </span>
  );
}

function Diamond() {
  return <span aria-hidden className="size-[5px] shrink-0 rotate-45" style={{ background: BLUSH, boxShadow: `0 0 0 1px ${GOLD}` }} />;
}
