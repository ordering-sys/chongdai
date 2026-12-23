"use client";
/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */

import { motion, type Transition } from "motion/react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { cn } from "@/lib/cn";
import { eventType } from "@/lib/event-types";
import { formatEnglishDate, formatKhmerDate } from "@/lib/khmer";
import type { Invitation, Template } from "@/lib/mock-data";
import type { DoorSide } from "@/modules/designs/types";
import { guestNameEn, guestNameKm, type InvitedGuest } from "@/modules/guest/lib/greeting";
import { GateLeafArt, Hairline } from "./art";
import { ART, DRIFT, OM, fitWords, lastName } from "./palette";
import "./theme.css";

/**
 * Chapter 1, The Secret Garden. The guest stands at a wrought-iron garden gate
 * early in the morning; mist lies over the conservatory walk beyond it. White
 * orchids grow through the ironwork, and a length of sage silk with a botanical
 * wax seal holds the two leaves together.
 *
 * On the tap (seconds; the shared doors swing the leaves, ./Doors):
 *   0.00–0.30  the wax gives under the finger and lifts; one petal lets go
 *   0.20–0.75  the silk loosens and slips away to both sides
 *   0.70–2.00  each leaf swings in on its own outer hinge, its flowers with it
 *   1.20–2.60  the guest passes between the stone posts; the mist clears (./Hero)
 *   1.90–3.30  the couple, under the conservatory's arch
 * "Reduce motion" opens at once (GuestShell skips the sequence).
 */

/** Where the lock rail, sash and seal sit. Leaves and content share it, so the seal always lies on the ironwork. */
const RAIL = "top-[65%] [@media(max-height:640px)]:top-[60%]";

const at = (delay: number, duration: number): Transition => ({ delay, duration, ease: DRIFT });

/** One leaf of the gate with the orchids growing through it (they travel with it). */
export function GateLeaf({ side }: { side: DoorSide; accent: string; opening: boolean }) {
  const left = side === "left";
  return (
    <span className="om-gate absolute inset-0 block">
      <span className={cn("absolute inset-x-0 block h-0", RAIL)}>
        <span className="absolute inset-x-0 top-0 block drop-shadow-[0_5px_7px_rgba(28,53,43,0.3)]">
          <GateLeafArt side={side} />
        </span>
        {left ? (
          <img
            src={ART.cascadeMid}
            alt=""
            className="om-nod absolute bottom-[-46px] left-[-34%] w-[118%] max-w-none drop-shadow-[0_10px_12px_rgba(28,53,43,0.32)]"
            style={{ "--at": "10% 12%", "--dur": "11s" } as React.CSSProperties}
          />
        ) : (
          <img
            src={ART.cluster}
            alt=""
            className="om-nod absolute top-[132px] right-[-20%] w-[74%] max-w-none drop-shadow-[0_10px_12px_rgba(28,53,43,0.32)] [@media(max-height:620px)]:top-[96px]"
            style={{ "--at": "90% 90%", "--dur": "13s", "--delay": "-5s" } as React.CSSProperties}
          />
        )}
      </span>
    </span>
  );
}

/** A slim limestone gatepost, which hides the hinges. It stays where it is; the guest walks past it. */
function Post({ side, opening }: { side: DoorSide; opening: boolean }) {
  const left = side === "left";
  return (
    <motion.span
      className={cn("absolute inset-y-0 block w-4 min-[400px]:w-5", left ? "left-0" : "right-0")}
      style={{
        backgroundColor: "#DDD9CC",
        backgroundImage: `linear-gradient(${left ? "90deg" : "270deg"}, rgba(28,53,43,0.34), rgba(255,255,255,0.4) 48%, rgba(255,255,255,0.12) 70%, rgba(28,53,43,0.26)), repeating-linear-gradient(180deg, transparent 0 118px, rgba(28,53,43,0.2) 118px 119px, rgba(255,255,255,0.5) 119px 120px), url(${ART.paper})`,
        backgroundSize: "auto, auto, 300px auto",
        boxShadow: "0 0 16px rgba(28,53,43,0.32)",
        transformOrigin: left ? "0 60%" : "100% 60%",
      }}
      initial={false}
      animate={opening ? { x: left ? "-130%" : "130%", scaleX: 1.5 } : { x: "0%", scaleX: 1 }}
      transition={{ delay: 1.5, duration: 1.3, ease: [0.5, 0, 0.3, 1] }}
    />
  );
}

/** Over the leaves: the stone posts, and the single petal that falls as the seal is broken. */
export function GardenThreshold({ opening }: { opening: boolean }) {
  return (
    <span aria-hidden className="pointer-events-none absolute inset-0 z-10 overflow-hidden">
      <Post side="left" opening={opening} />
      <Post side="right" opening={opening} />
      <motion.img
        src={ART.petals[0]}
        alt=""
        className="absolute top-[52%] left-[30%] w-6 drop-shadow-[0_4px_4px_rgba(28,53,43,0.3)]"
        initial={false}
        animate={opening ? { opacity: [0, 1, 1, 0], x: [0, 18, -6, 22], y: [0, 70, 190, 330], rotate: [0, 60, 130, 210] } : { opacity: 0, x: 0, y: 0, rotate: 0 }}
        transition={{ duration: 2.3, delay: 0.1, ease: "easeIn", opacity: { duration: 2.3, delay: 0.1, times: [0, 0.08, 0.8, 1] } }}
      />
    </span>
  );
}

/**
 * The words above the gate (heading, names, date on pale morning mist), the
 * silk and its wax seal on the lock rail, the cue, and the guest's own vellum
 * card when the link is personal.
 */
export function GateContent({ invitation: inv, template, guest, opening }: { invitation: Invitation; template: Template; guest?: InvitedGuest; opening: boolean }) {
  const type = eventType(template.eventType);
  const reduce = useReducedMotion();
  const groomEn = lastName(inv.groomEn), brideEn = lastName(inv.brideEn);
  const leave = (delay: number) => ({
    initial: false as const,
    animate: opening ? { opacity: 0, y: -12 } : { opacity: 1, y: 0 },
    transition: at(delay, 0.55),
  });

  return (
    <span className="absolute inset-0 z-20 block" style={{ color: OM.ink }}>
      {/* Mist thick enough to read on. */}
      <motion.span
        aria-hidden
        className="absolute inset-x-0 top-0 block h-[47%] [@media(max-height:560px)]:h-[70%]"
        style={{ background: `linear-gradient(180deg, rgba(252,252,248,0.9), rgba(248,247,242,0.84) 62%, transparent)` }}
        initial={false}
        animate={{ opacity: opening ? 0 : 1 }}
        transition={at(0.35, 1.3)}
      />
      <span className="absolute inset-x-0 top-0 flex h-[36%] min-h-[190px] flex-col items-center justify-center px-8 pt-[max(18px,env(safe-area-inset-top))] text-center [@media(max-height:640px)]:min-h-0 [@media(max-height:640px)]:pt-2">
        <motion.span {...leave(0.1)} className="flex flex-col items-center">
          <span lang="km" className="font-moul text-[14px] leading-[1.9]" style={{ color: OM.botanical }}>{type.headingKm}</span>
          <span lang="en" className="font-serif text-[17px] italic" style={{ color: OM.botanical }}>{type.headingEn}</span>
        </motion.span>
        <motion.span {...leave(0.16)} className="mt-1.5 flex w-full flex-col items-center">
          <span lang="km" className="font-moul text-[clamp(22px,7.2vw,30px)] leading-[1.75] wrap-anywhere">
            {lastName(inv.groomKm)} <span className="font-khmer text-[0.7em]" style={{ color: OM.champagneInk }}>&amp;</span> {lastName(inv.brideKm)}
          </span>
          <span lang="en" className="font-serif leading-[1.1] wrap-anywhere" style={{ fontSize: fitWords("clamp(36px, 11.6vw, 52px)", `${groomEn} ${brideEn}`, "min(100vw, 480px) - 72px") }}>
            {groomEn} <span className="italic" style={{ color: OM.champagneInk }}>&amp;</span> {brideEn}
          </span>
        </motion.span>
        {inv.eventDate && (
          <motion.span {...leave(0.22)} className="mt-2 flex flex-col items-center">
            <Hairline className="mb-2 w-24" />
            <span lang="km" className="text-[14px] leading-[1.8]">{formatKhmerDate(inv.eventDate)}</span>
            <span lang="en" className="text-[14px]">{formatEnglishDate(inv.eventDate)}</span>
          </motion.span>
        )}
      </span>

      {/* The silk across the lock rail, and the seal that holds it. */}
      <span className={cn("absolute inset-x-0 block h-0", RAIL)}>
        {(["left", "right"] as const).map((side) => {
          const left = side === "left";
          return (
            <motion.span
              key={side}
              className="absolute top-0 block w-[52%]"
              style={{ [side]: 0, transformOrigin: left ? "0 50%" : "100% 50%" }}
              initial={false}
              animate={opening ? { x: left ? "-22%" : "22%", y: 74, rotate: left ? 26 : -26, scaleX: 0.72, opacity: 0 } : { x: "0%", y: 0, rotate: 0, scaleX: 1, opacity: 1 }}
              transition={{ ...at(0.2, 0.85), opacity: { delay: 0.55, duration: 0.5 } }}
            >
              <img src={ART.sash} alt="" className={cn("block w-full -translate-y-1/2 drop-shadow-[0_5px_5px_rgba(28,53,43,0.32)]", !left && "-scale-x-100")} />
            </motion.span>
          );
        })}
        <span className="absolute top-0 left-1/2 block -translate-x-1/2 -translate-y-1/2">
          <motion.span
            className="relative block size-[104px] [@media(max-height:640px)]:size-[86px]"
            initial={false}
            animate={opening ? { scale: [1, 0.94, 1.05, 0.96], y: [0, 2, -10, -52], rotate: [0, 0, -4, -12], opacity: [1, 1, 1, 0] } : { scale: 1, y: 0, rotate: 0, opacity: 1 }}
            transition={opening ? { duration: 0.85, times: [0, 0.18, 0.42, 1], ease: "easeOut" } : { duration: 0 }}
          >
            {!opening && !reduce && <span aria-hidden className="om-hint absolute inset-1 rounded-full border-2 border-[#FCFCF8]" />}
            <img src={ART.seal} alt="" className="relative block size-full drop-shadow-[0_8px_10px_rgba(28,53,43,0.42)]" />
          </motion.span>
        </span>
        <span className="absolute inset-x-0 top-[66px] flex flex-col items-center gap-3 px-6 [@media(max-height:640px)]:top-[52px] [@media(max-height:640px)]:gap-1.5">
          <motion.span
            className="flex min-h-10 items-center rounded-full bg-[#FCFCF8]/95 px-5 text-[13.5px] font-medium shadow-[0_6px_16px_rgba(28,53,43,0.28)]"
            initial={false}
            animate={opening ? { opacity: 0, y: 8 } : { opacity: 1, y: 0 }}
            transition={at(0, 0.3)}
          >
            <span lang="km" className="leading-[1.7]">ចុចលើត្រា ដើម្បីបើកទ្វារសួន</span>
            <span lang="en">Tap to open the garden gate</span>
          </motion.span>
          {guest && (
            <motion.span {...leave(0.05)} className="block w-[min(82%,300px)] rounded-[3px] bg-[#FCFCF8]/95 px-4 py-2.5 text-center shadow-[0_10px_22px_-10px_rgba(28,53,43,0.5)]">
              <GuestLine guest={guest} />
            </motion.span>
          )}
        </span>
      </span>
    </span>
  );
}

/** "Specially invited" and the guest's own title and name. */
export function GuestLine({ guest }: { guest: InvitedGuest }) {
  return (
    <>
      <span lang="km" className="block text-[13px] leading-[1.8]" style={{ color: OM.botanical }}>សូមគោរពអញ្ជើញ</span>
      <span lang="km" className="block font-moul text-[16px] leading-[1.9] wrap-anywhere">{guestNameKm(guest)}</span>
      <span lang="en" className="block text-[13px]" style={{ color: OM.botanical }}>Specially invited</span>
      <span lang="en" className="block font-serif text-[20px] leading-snug italic wrap-anywhere">{guestNameEn(guest)}</span>
    </>
  );
}
