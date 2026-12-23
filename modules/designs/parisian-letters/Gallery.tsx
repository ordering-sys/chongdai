"use client";

import { useState, type ReactNode } from "react";
import { motion } from "motion/react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { cn } from "@/lib/cn";
import { eventType, type EventType } from "@/lib/event-types";
import { formatEnglishDate, formatKhmerDate } from "@/lib/khmer";
import { useLanguage } from "@/lib/i18n";
import { CancelWaves, PrintFrame, WeddingStamp } from "./art";
import { script } from "./fonts";
import { PlTurnIcon } from "./icons";
import { GLIDE, PL, type Names } from "./palette";
import { Photo, PlPhotoButton, type Shot } from "./Viewer";

/**
 * Chapter 8, The Postcard Album: photographs kept in different ways, as people
 * keep them: a postcard that turns over, a stamp, a full-width view, two prints
 * overlapping, one held by paper corners. Nothing lies over a photo, and every
 * one opens whole in the viewer.
 */
type Kind = "postcard" | "stamp" | "view" | "pair" | "corners" | "print";

/** The order of frames for `n` photos, so any number reads as a finished album. */
function sequence(n: number): Kind[] {
  const plans: Record<number, Kind[]> = {
    0: [], 1: ["postcard"], 2: ["postcard", "corners"], 3: ["postcard", "pair"], 4: ["postcard", "view", "pair"],
    5: ["postcard", "stamp", "view", "pair"], 6: ["postcard", "stamp", "view", "pair", "corners"], 7: ["postcard", "stamp", "view", "pair", "print", "corners"],
  };
  return n <= 7 ? plans[n] : ["postcard", "stamp", "view", "pair", "print", ...sequence(n - 6)];
}

/** Laid down on the page once, from where a hand would bring it (instant for "reduce motion"). */
function Lay({ children, className, turn = 0, x = 0, delay = 0 }: { children: ReactNode; className?: string; turn?: number; x?: number; delay?: number }) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 44, x, rotate: turn + (x < 0 ? -4 : 4) }}
      whileInView={{ opacity: 1, y: 0, x: 0, rotate: turn }}
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      transition={reduced ? { duration: 0 } : { delay, duration: 0.9, ease: GLIDE, opacity: { duration: 0.35, delay } }}
    >
      {children}
    </motion.div>
  );
}

type FrameProps = { shot: Shot; index: number };
const FILL = "size-full object-cover object-[50%_30%]";
/** A frame's shape: the photo's own, kept between `min` and `max` (width over height). */
function useShape(start: number, min: number, max: number) {
  const [ratio, setRatio] = useState(start);
  return [ratio, (r: number) => setRatio(Math.min(max, Math.max(min, r)))] as const;
}

/** The first photo, as a postcard: its picture side, and a reverse with the couple's stamp and the day. */
function Postcard({ shot, index, names, date, type }: FrameProps & { names: Names; date: string; type: EventType }) {
  const [over, setOver] = useState(false);
  const [ratio, onRatio] = useShape(0.8, 0.74, 1.5);
  const reduced = useReducedMotion();
  const km = useLanguage().lang === "km";
  const t = eventType(type);
  const face = "absolute inset-0 [backface-visibility:hidden]";
  return (
    <div>
      <div className="mx-auto [perspective:1500px]" style={{ aspectRatio: ratio, width: `min(100%, ${Math.round(470 * ratio)}px)` }}>
        <motion.div className="relative size-full [transform-style:preserve-3d]" initial={false} animate={{ rotateY: over ? 180 : 0 }} transition={{ duration: reduced ? 0 : 0.85, ease: GLIDE }}>
          <div className={face} inert={over}>
            <PrintFrame className="size-full"><PlPhotoButton index={index} inset className="relative size-full"><Photo src={shot.src} alt={shot.alt} onRatio={onRatio} className={FILL} /></PlPhotoButton></PrintFrame>
          </div>
          <div className={cn(face, "[transform:rotateY(180deg)]")} aria-hidden={!over}>
            <PrintFrame className="size-full">
              <span className="relative flex size-full flex-col p-[5%]" style={{ color: PL.ink }}>
                <span className="relative ml-auto block w-[27%] max-w-24">
                  <WeddingStamp names={names} date={date} />
                  <CancelWaves className="absolute top-[38%] right-[52%] h-[34%] w-[170%]" />
                </span>
                <span className="mt-auto flex flex-col">
                  <span lang="km" className="font-moul text-[clamp(16px,5.4cqw,21px)] leading-[1.9] wrap-anywhere">{names.groomKm} &amp; {names.brideKm}</span>
                  <span lang="en" className={cn(script.className, "text-[clamp(30px,10.5cqw,42px)] leading-[1.1] wrap-anywhere")}>{names.groomEn} &amp; {names.brideEn}</span>
                  {[[t.km, t.en], date ? [formatKhmerDate(date), formatEnglishDate(date)] : null].map((l) => l && (
                    <span key={l[1]} className="block border-b border-[#426587]/60 pt-2.5 pb-1 text-[14.5px]"><span lang="km" className="block leading-[1.75]">{l[0]}</span><span lang="en" className="block">{l[1]}</span></span>
                  ))}
                </span>
              </span>
            </PrintFrame>
          </div>
        </motion.div>
      </div>
      <button
        type="button"
        aria-pressed={over}
        onClick={() => setOver((v) => !v)}
        className="mx-auto mt-2 flex min-h-11 cursor-pointer items-center gap-2 rounded-[4px] px-4 text-[14.5px] font-medium underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-[#294B6B]"
        style={{ color: PL.deep }}
      >
        <PlTurnIcon size={19} />
        {km ? "ត្រឡប់កាត" : "Turn the postcard over"}
      </button>
    </div>
  );
}

/** Kept as a stamp: punched edges and a white margin. */
function StampPhoto({ shot, index }: FrameProps) {
  const [ratio, onRatio] = useShape(0.8, 0.72, 1.4);
  return (
    <div className="drop-shadow-[0_8px_12px_rgba(32,54,76,0.22)]">
      <div className="pl-perforated"><PlPhotoButton index={index} className="relative block w-full" ><span className="block" style={{ aspectRatio: ratio }}><Photo src={shot.src} alt={shot.alt} onRatio={onRatio} className={FILL} /></span></PlPhotoButton></div>
    </div>
  );
}

/** The whole width of the page. */
function View({ shot, index }: FrameProps) {
  const [ratio, onRatio] = useShape(0.86, 0.8, 1.8);
  return (
    <div className="relative -mx-6" style={{ aspectRatio: ratio }}>
      <PlPhotoButton index={index} inset className="absolute inset-0 size-full"><Photo src={shot.src} alt={shot.alt} onRatio={onRatio} className={FILL} /></PlPhotoButton>
    </div>
  );
}

function Print({ shot, index }: FrameProps) {
  const [ratio, onRatio] = useShape(0.8, 0.74, 1.5);
  return (
    <div style={{ aspectRatio: ratio }}>
      <PrintFrame className="size-full"><PlPhotoButton index={index} inset className="relative size-full"><Photo src={shot.src} alt={shot.alt} onRatio={onRatio} className={FILL} /></PlPhotoButton></PrintFrame>
    </div>
  );
}

/** Mounted on powder-blue album card, its four corners slipped under paper triangles that stop at the photo's white border. */
function Corners({ shot, index }: FrameProps) {
  const [ratio, onRatio] = useShape(0.8, 0.74, 1.5);
  const tri = "absolute size-9 bg-[#F4EEE0] shadow-[0_1px_2px_rgba(32,54,76,0.3)]";
  return (
    <div className="relative -mx-6 px-9 py-9" style={{ background: "linear-gradient(168deg, #D6E2EC, #BFD1E1)" }}>
      <div className="relative">
        <div className="bg-[#FBF8F1] p-5 shadow-[0_2px_3px_rgba(32,54,76,0.22),0_12px_20px_-8px_rgba(32,54,76,0.3)]" style={{ aspectRatio: ratio }}>
          <PlPhotoButton index={index} className="relative size-full"><Photo src={shot.src} alt={shot.alt} onRatio={onRatio} className={FILL} /></PlPhotoButton>
        </div>
        <span aria-hidden className={cn(tri, "-top-1.5 -left-1.5 [clip-path:polygon(0_0,100%_0,0_100%)]")} />
        <span aria-hidden className={cn(tri, "-top-1.5 -right-1.5 [clip-path:polygon(0_0,100%_0,100%_100%)]")} />
        <span aria-hidden className={cn(tri, "-bottom-1.5 -left-1.5 [clip-path:polygon(0_0,100%_100%,0_100%)]")} />
        <span aria-hidden className={cn(tri, "-right-1.5 -bottom-1.5 [clip-path:polygon(100%_0,100%_100%,0_100%)]")} />
      </div>
    </div>
  );
}

export function PlAlbum({ shots, names, date, type }: { shots: Shot[]; names: Names; date: string; type: EventType }) {
  const n = shots.length;
  // The cover was the first postcard of the letter, so with more photos the album leads with the next one and keeps it for last.
  const order = shots.map((_, i) => (i + 1) % n);
  let next = 0;
  const take = (): FrameProps => { const index = order[next++]; return { shot: shots[index], index }; };
  return (
    <div className="flex flex-col gap-14">
      {sequence(n).map((kind, i) => {
        const a = take();
        switch (kind) {
          case "postcard": return <Lay key={i} turn={0}><Postcard {...a} names={names} date={date} type={type} /></Lay>;
          case "stamp": return <Lay key={i} turn={2.2} x={26} className="ml-auto w-[74%]"><StampPhoto {...a} /></Lay>;
          case "view": return <Lay key={i}><View {...a} /></Lay>;
          case "pair": {
            const b = take();
            return (
              <div key={i} className="relative -mx-2">
                <Lay turn={-2.6} x={-24} className="w-[63%]"><Print {...a} /></Lay>
                <Lay turn={2.2} x={24} delay={0.12} className="relative -mt-[22%] ml-auto w-[60%]"><Print {...b} /></Lay>
              </div>
            );
          }
          case "corners": return <Lay key={i}><Corners {...a} /></Lay>;
          case "print": return <Lay key={i} turn={-1.8} x={-20} className="w-[82%]"><Print {...a} /></Lay>;
        }
      })}
    </div>
  );
}
