"use client";
/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */

import { useRef } from "react";
import { motion, type Transition } from "motion/react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { cn } from "@/lib/cn";
import { eventType } from "@/lib/event-types";
import { formatEnglishDate, formatKhmerDate } from "@/lib/khmer";
import type { Invitation, Template } from "@/lib/mock-data";
import type { DoorSide } from "@/modules/designs/types";
import { guestNameEn, guestNameKm, type InvitedGuest } from "@/modules/guest/lib/greeting";
import { Crest, GateLeafArt, GoldRule, Medallion, SilkBand, TeakBoard } from "./art";
import { useScenePause } from "./Petals";
import { ART, GRACE, KH, fitWords, initials, lastName } from "./palette";
import "./theme.css";

/**
 * The Royal Khmer Gates, Khmer Heritage's opening. The guest stands before a
 * pair of carved teak doors under a teak transom bearing the couple's names;
 * golden shower hangs from the beam, morning light slants across the carving,
 * and the doors are held by an emerald silk sash and the couple's gold seal.
 *
 * On the tap (seconds; the shared doors swing on their hinges, ./Doors):
 *   0.00–0.30  the seal gives under the finger and light runs across the gold
 *   0.30–0.80  the seal lifts away, the sash slips loose to both sides, the
 *              names and the guest's nameplate fade, a line of sun opens at the seam
 *   0.80–2.60  each leaf swings in from its own hinge, catching the light then
 *              turning into shade, its thickness showing; sunlight floods through,
 *              the beam and the flowers drift up and past as the view moves forward,
 *              petals shaken loose fall through the doorway
 *   2.20–3.40  the courtyard beyond: the couple under the gable (./Hero)
 * "Reduce motion" opens at once (GuestShell skips the sequence).
 */

const at = (delay: number, duration: number, extra?: Partial<Transition>): Transition => ({ delay, duration, ease: GRACE, ...extra });
/** The leaves start to swing at 0.8 s and are gone by 2.6 s (Doors.tsx `opening`). */
const SWING = { start: 0.8, length: 1.8 } as const;

/** One leaf: the carved teak (./art), its edge for the swing, and the light moving over it. */
export function GateLeaf({ side, opening }: { side: DoorSide; accent: string; opening: boolean }) {
  const reduce = useReducedMotion();
  const left = side === "left";
  return (
    <span className="kh-gate absolute inset-0 block" style={{ transformStyle: "preserve-3d" }}>
      <GateLeafArt side={side} />
      {/* The door's thickness, turned 90° behind its free edge: seen only as the leaf swings. */}
      <span
        aria-hidden
        className={cn("absolute inset-y-0 block w-[18px]", left ? "right-0" : "left-0")}
        style={{
          transformOrigin: left ? "100% 50%" : "0 50%",
          transform: left ? "rotateY(-90deg)" : "rotateY(90deg)",
          background: `linear-gradient(90deg, #1E0E06, #4A2814 45%, #2A1409), url(${ART.teak}) center / cover`,
          backgroundBlendMode: "multiply",
        }}
      />
      {!reduce && (
        <span aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
          {/* As it starts to move, a glance of morning sun crosses the carving from the seam to the hinge… */}
          <motion.span
            className="absolute inset-y-0 w-[70%] mix-blend-screen"
            style={{ [left ? "right" : "left"]: 0, background: `linear-gradient(${left ? "270deg" : "90deg"}, transparent, rgba(255,226,170,0.35) 40%, rgba(255,240,210,0.55) 50%, rgba(255,226,170,0.35) 60%, transparent)` }}
            initial={false}
            animate={opening ? { x: left ? ["40%", "-160%"] : ["-40%", "160%"], opacity: [0, 1, 0] } : { opacity: 0 }}
            transition={{ duration: 1.2, ease: [0.4, 0, 0.2, 1], delay: SWING.start - 0.1 }}
          />
          {/* …then it falls into shade as it turns away from the light, deepest at its far edge. */}
          <motion.span
            className="absolute inset-0"
            style={{ background: `linear-gradient(${left ? "90deg" : "270deg"}, rgba(8,3,1,0.5), rgba(8,3,1,0.9))` }}
            initial={false}
            animate={opening ? { opacity: [0, 0.06, 0.85] } : { opacity: 0 }}
            transition={{ duration: SWING.length, delay: SWING.start, times: [0, 0.16, 1], ease: "easeIn" }}
          />
        </span>
      )}
    </span>
  );
}

/** Dust turning in the sunbeams (fixed, so the server and the browser draw the same): left, top, size, s, delay, drift. */
const MOTES = [
  [16, 38, 2, 10, 0, 8], [27, 52, 1.5, 12, 2.4, -6], [38, 30, 2.5, 11, 4.8, 10], [61, 44, 1.5, 13, 1.2, -8],
  [72, 34, 2, 10.5, 3.6, 6], [84, 50, 1.5, 12.5, 6, -10], [22, 74, 2, 11.5, 4.2, 6], [78, 70, 2, 10, 7.2, -6],
] as const;

/** Petals shaken from the golden shower as the gates part: x %, y %, size px, drift px, fall px, turn deg, delay s, duration s. */
const BURST: [number, number, number, number, number, number, number, number][] = [
  [10, 26, 18, -30, 520, 300, 0.8, 2.6], [20, 30, 14, 40, 560, 260, 1.0, 2.5], [30, 24, 16, -20, 600, 380, 0.9, 2.7],
  [70, 25, 15, 30, 590, 320, 0.85, 2.6], [80, 29, 18, 50, 540, 360, 0.95, 2.7], [90, 26, 13, -40, 500, 240, 1.1, 2.4],
  [14, 34, 12, -50, 480, 280, 1.15, 2.5], [86, 35, 12, 40, 470, 300, 1.2, 2.5], [40, 28, 11, 30, 600, 200, 1.3, 2.4],
  [60, 27, 13, -30, 600, 260, 1.25, 2.4],
];

/**
 * Over the leaves. While they wait: sunbeams slant through from the upper left,
 * dust turns in them, warm light seeps through the seam. On the tap a line of sun
 * opens along the seam and blooms outward; rays widen as the leaves part, petals
 * fall through, and a last warm light carries the guest into the courtyard.
 */
export function GateLight({ opening }: { opening: boolean }) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);
  useScenePause(ref);
  return (
    <span ref={ref} aria-hidden className="pointer-events-none absolute inset-0 z-10 overflow-hidden">
      {/* A soft vignette, so the edges recede and the seal holds the eye. */}
      <span className="absolute inset-0" style={{ background: "radial-gradient(ellipse 90% 70% at 50% 60%, transparent 55%, rgba(10,4,2,0.55))" }} />
      {!reduce && (
        <motion.span className="absolute inset-0" initial={false} animate={{ opacity: opening ? 0 : 1 }} transition={{ duration: 0.6 }}>
          <span className="kh-rays absolute -inset-[20%]" />
          {/* Light from the courtyard beyond, through the joint between the leaves. */}
          <motion.span
            className="absolute inset-y-[18%] left-1/2 w-6 -translate-x-1/2 blur-[3px] mix-blend-screen"
            style={{ background: "linear-gradient(90deg, transparent, rgba(255,214,150,0.45) 38%, rgba(255,240,205,0.12) 50%, rgba(255,214,150,0.45) 62%, transparent)" }}
            animate={{ opacity: [0.4, 0.9, 0.4] }}
            transition={{ duration: 5, ease: "easeInOut", repeat: Infinity }}
          />
          {MOTES.map(([left, top, size, dur, delay, dx], i) => (
            <span
              key={i}
              className="kh-mote absolute rounded-full"
              style={{ left: `${left}%`, top: `${top}%`, width: size, height: size, background: "#FFEBC2", boxShadow: "0 0 4px rgba(255,235,194,0.9)", "--dur": `${dur}s`, "--delay": `${delay}s`, "--dx": `${dx}px` } as React.CSSProperties}
            />
          ))}
        </motion.span>
      )}

      {/* The tap: a thread of sun opens at the seam… */}
      <span className="absolute inset-0 flex justify-center">
        <motion.span
          className="h-full w-[3px]"
          style={{ background: "linear-gradient(180deg, transparent, #FFF1CC 18%, #FFFFFF 50%, #FFF1CC 82%, transparent)", boxShadow: "0 0 18px 6px rgba(255,232,180,0.7)" }}
          initial={false}
          animate={opening ? { opacity: [0, 1, 1, 0], scaleY: [0, 1, 1, 1], scaleX: [1, 1, 8, 32] } : { opacity: 0, scaleY: 0, scaleX: 1 }}
          transition={{ duration: 1.8, delay: 0.35, times: [0, 0.3, 0.55, 1], ease: "easeInOut" }}
        />
      </span>
      {/* …rays widen out of the courtyard as the leaves part… */}
      <motion.span
        className="absolute top-[45%] left-1/2 size-[170%] -translate-x-1/2 -translate-y-1/2 blur-[2px] mix-blend-screen [mask-image:radial-gradient(circle,black_6%,transparent_55%)]"
        style={{ background: "repeating-conic-gradient(from 0deg, rgba(255,222,160,0) 0deg, rgba(255,230,180,0.45) 2.5deg, rgba(255,222,160,0) 5deg, transparent 5deg 14deg)" }}
        initial={false}
        animate={opening ? { opacity: [0, 0.75, 0.45, 0], scale: [0.35, 1, 1.25, 1.45], rotate: [0, 5, 10, 14] } : { opacity: 0, scale: 0.35, rotate: 0 }}
        transition={{ duration: 2.6, delay: SWING.start, times: [0, 0.3, 0.7, 1], ease: "easeOut" }}
      />
      {/* …golden petals shaken loose fall through the doorway… */}
      {BURST.map(([x, y, size, dx, dy, turn, delay, duration], i) => (
        <motion.img
          key={i}
          src={ART.petals[i % 3]}
          alt=""
          className="absolute h-auto drop-shadow-[0_2px_3px_rgba(30,14,4,0.4)]"
          style={{ left: `${x}%`, top: `${y}%`, width: size }}
          initial={false}
          animate={opening ? { opacity: [0, 1, 1, 0], x: [0, dx * 0.4, dx], y: [0, dy * 0.45, dy], rotate: [0, turn], scale: [0.7, 1.1, 1.5] } : { opacity: 0, x: 0, y: 0, rotate: 0, scale: 0.7 }}
          transition={{ duration, delay, ease: [0.3, 0, 0.6, 1], opacity: { duration, delay, times: [0, 0.12, 0.75, 1] } }}
        />
      ))}
      {/* …and a last warm light as the view comes out into the courtyard. */}
      <motion.span
        className="absolute inset-0 mix-blend-screen"
        style={{ background: "radial-gradient(ellipse 65% 50% at 50% 40%, rgba(255,238,205,0.85), rgba(255,214,160,0.25) 45%, transparent 75%)" }}
        initial={false}
        animate={opening ? { opacity: [0, 0, 0.85, 0] } : { opacity: 0 }}
        transition={{ duration: 3.4, times: [0, 0.45, 0.72, 1], ease: "easeInOut" }}
      />
    </span>
  );
}

/**
 * The middle of the gates: the teak transom with the heading, the couple's names
 * and the date engraved in gold, golden shower hanging from it; the gold seal on
 * its silk sash across the lock rail; the "tap" cue; the guest's nameplate.
 */
export function GateContent({ invitation: inv, template, guest, opening }: { invitation: Invitation; template: Template; guest?: InvitedGuest; opening: boolean }) {
  const type = eventType(template.eventType);
  const reduce = useReducedMotion();
  const fade = (delay: number) => ({
    initial: false as const,
    animate: opening ? { opacity: 0, y: -14 } : { opacity: 1, y: 0 },
    transition: at(0.15 + delay, 0.5),
  });
  const groomEn = lastName(inv.groomEn), brideEn = lastName(inv.brideEn);

  return (
    <span className="absolute inset-0 z-20 block" style={{ color: KH.parchment }}>
      {/* The transom and its flowers: they rise past the guest as the view moves through the doorway. */}
      <motion.span
        className="absolute inset-x-0 top-0 block"
        style={{ transformOrigin: "50% 0" }}
        initial={false}
        animate={opening ? { y: "-30%", scale: 1.12, opacity: 0 } : { y: "0%", scale: 1, opacity: 1 }}
        transition={opening ? { y: at(0.8, 1.5), scale: at(0.8, 1.5), opacity: at(1.2, 1.0) } : { duration: 0 }}
      >
        {/* Golden shower hanging from behind the beam over each leaf, swaying a little. */}
        <span aria-hidden className="pointer-events-none absolute inset-x-0 top-full block">
          <img src={ART.spraySmall} alt="" className={cn("absolute -top-4 left-[-16%] w-[54%] max-w-65 drop-shadow-[0_10px_14px_rgba(10,4,2,0.5)]", reduce ? "-scale-x-100" : "kh-sway-flip")} />
          <img src={ART.spraySmall} alt="" className={cn("absolute -top-4 right-[-16%] w-[54%] max-w-65 drop-shadow-[0_10px_14px_rgba(10,4,2,0.5)]", !reduce && "kh-sway")} />
        </span>
        <TeakBoard as="span" className="px-6 pt-[max(22px,env(safe-area-inset-top))] pb-8 text-center [@media(max-height:560px)]:pt-3 [@media(max-height:560px)]:pb-5">
          <motion.span {...fade(0)} className="flex flex-col items-center">
            <span lang="km" className="font-moul text-[14px] leading-[1.9]" style={{ color: KH.champagne }}>{type.headingKm}</span>
            <span lang="en" className="text-[10.5px] tracking-[0.34em] uppercase" style={{ color: KH.softGold }}>{type.headingEn}</span>
            <GoldRule className="mt-2 w-36" color={KH.champagne} />
          </motion.span>
          <motion.span {...fade(0.05)} className="mt-2 flex w-full flex-col items-center [text-shadow:0_2px_6px_rgba(10,4,2,0.6)]">
            <span lang="km" className="font-moul text-[clamp(21px,6.8vw,28px)] leading-[1.75] break-words">
              {lastName(inv.groomKm)} <span className="font-khmer text-[0.72em]" style={{ color: KH.champagne }}>&amp;</span> {lastName(inv.brideKm)}
            </span>
            <span lang="en" className="font-serif leading-[1.12] wrap-anywhere" style={{ fontSize: fitWords("clamp(30px, 9.6vw, 42px)", `${groomEn} ${brideEn}`) }}>
              {groomEn} <span className="italic" style={{ color: KH.champagne }}>&amp;</span> {brideEn}
            </span>
          </motion.span>
          {inv.eventDate && (
            <motion.span {...fade(0.1)} className="mt-1.5 flex flex-col items-center" style={{ color: KH.softGold }}>
              <span lang="km" className="text-[14px] leading-[1.8]">{formatKhmerDate(inv.eventDate)}</span>
              <span lang="en" className="text-[11.5px] tracking-[0.28em] uppercase">{formatEnglishDate(inv.eventDate)}</span>
            </motion.span>
          )}
          <Crest className="absolute -bottom-[22px] left-1/2 w-[26px] -translate-x-1/2 drop-shadow-[0_3px_4px_rgba(10,4,2,0.55)]" />
        </TeakBoard>
      </motion.span>

      {/* The lock rail: the silk sash across both leaves, tied by the couple's seal. */}
      <span className="absolute inset-x-0 top-[63.5%] block h-0 [@media(max-height:560px)]:top-[60%]">
        {(["left", "right"] as const).map((side) => (
          <motion.span
            key={side}
            className="absolute top-0 block w-1/2 -translate-y-1/2"
            style={{ [side]: 0, transformOrigin: side === "left" ? "0 50%" : "100% 50%" }}
            initial={false}
            animate={opening ? { x: side === "left" ? "-75%" : "75%", y: 26, rotate: side === "left" ? -6 : 6, opacity: 0 } : { x: "0%", y: 0, rotate: 0, opacity: 1 }}
            transition={at(0.3, 0.7)}
          >
            <SilkBand className="h-[20px]" />
          </motion.span>
        ))}
        <span className="absolute top-0 left-1/2 block -translate-x-1/2 -translate-y-1/2">
          <motion.span
            className="relative block"
            initial={false}
            animate={opening ? { scale: [1, 0.93, 1.06, 0.92], y: [0, 2, -8, -46], opacity: [1, 1, 1, 0] } : { scale: 1, y: 0, opacity: 1 }}
            transition={opening ? { duration: 0.95, times: [0, 0.25, 0.5, 1], ease: "easeOut" } : { duration: 0 }}
          >
            {!opening && !reduce && <span aria-hidden className="kh-seal-hint absolute -inset-1.5 rounded-full border-2" style={{ borderColor: KH.softGold }} />}
            <Medallion size={108} monogram={initials(inv.groomEn, inv.brideEn)} className="[@media(max-height:560px)]:scale-[0.8]">
              <span aria-hidden className="absolute inset-0 overflow-hidden rounded-full">
                <span className={cn("kh-sheen absolute inset-0 block", opening ? "kh-sheen-once" : !reduce && "kh-sheen-idle")} />
              </span>
            </Medallion>
          </motion.span>
        </span>
      </span>

      {/* The cue, and the guest's own nameplate under it (personal links). */}
      <span className="absolute inset-x-0 top-[calc(63.5%+68px)] flex flex-col items-center gap-3 px-6 [@media(max-height:560px)]:top-[calc(60%+50px)]">
        <motion.span
          className="flex min-h-11 items-center rounded-full px-5 text-[13px] whitespace-nowrap shadow-[0_6px_16px_rgba(10,4,2,0.45)]"
          style={{ background: "rgba(251,246,233,0.94)", color: KH.ink }}
          initial={false}
          animate={opening ? { opacity: 0, y: 8 } : { opacity: 1, y: 0 }}
          transition={at(0.05, 0.3)}
        >
          <span lang="km" className="leading-[1.7]">ចុចលើត្រាមាស ដើម្បីបើកទ្វារ</span>
          <span lang="en">Tap the golden seal to open</span>
        </motion.span>
        {guest && (
          <motion.span {...fade(0)} className="block w-[min(80%,300px)]">
            <GuestPlate guest={guest} />
          </motion.span>
        )}
      </span>
    </span>
  );
}

/** The guest's nameplate: warm ivory paper with a fine gold double edge. */
export function GuestPlate({ guest }: { guest: InvitedGuest }) {
  return (
    <span
      className="block px-4 py-2.5 text-center"
      style={{
        background: "linear-gradient(180deg, #FFFCF2, #F3E8CF)",
        color: KH.ink,
        boxShadow: `0 10px 22px -8px rgba(10,4,2,0.65), inset 0 0 0 1px ${KH.gold}, inset 0 0 0 3px #FBF6E9, inset 0 0 0 4px rgba(180,147,81,0.55)`,
      }}
    >
      <span lang="km" className="block text-[12px] leading-[1.8]" style={{ color: KH.goldInk }}>សូមគោរពអញ្ជើញ</span>
      <span lang="km" className="block font-moul text-[15px] leading-[1.9] break-words" style={{ color: KH.jade }}>{guestNameKm(guest)}</span>
      <span lang="en" className="block text-[12.5px]" style={{ color: KH.goldInk }}>Specially invited</span>
      <span lang="en" className="block font-serif text-[18px] leading-snug italic break-words" style={{ color: KH.jade }}>{guestNameEn(guest)}</span>
    </span>
  );
}
