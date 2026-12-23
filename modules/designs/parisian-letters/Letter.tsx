"use client";
/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */

import { useContext, type ReactNode } from "react";
import { motion } from "motion/react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { cn } from "@/lib/cn";
import { eventType, type EventType } from "@/lib/event-types";
import { formatEnglishDate, formatKhmerDate, formatTime } from "@/lib/khmer";
import type { Invitation } from "@/lib/mock-data";
import { DoorsOpenContext } from "@/modules/guest/components/reveal";
import { guestNameEn, guestNameKm, type InvitedGuest } from "@/modules/guest/lib/greeting";
import { InkRule } from "./art";
import { script } from "./fonts";
import { ART, GLIDE, PL, fitWords } from "./palette";

/** One third of the folded sheet. It opens downwards from the crease above it; the last third hangs from the middle one, as real paper does. */
function Leaf({ children, order, className, below }: { children: ReactNode; order: number; className?: string; below?: ReactNode }) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      variants={{ folded: { rotateX: -94 }, open: { rotateX: 0 } }}
      transition={reduced ? { duration: 0 } : { duration: 0.85, delay: 0.15 + (order - 1) * 0.5, ease: GLIDE }}
      style={{ transformOrigin: "50% 0", transformPerspective: 1400 }}
    >
      <div className={cn("pl-leaf relative", className)}>
        <span aria-hidden className="pl-crease -top-1.5" />
        {children}
        {/* The leaf is in its own shade until it lies flat. */}
        <motion.span aria-hidden className="pointer-events-none absolute inset-0 bg-[#20364C]" variants={{ folded: { opacity: 0.22 }, open: { opacity: 0 } }} transition={reduced ? { duration: 0 } : { duration: 0.85, delay: 0.15 + (order - 1) * 0.5, ease: GLIDE }} />
      </div>
      {below}
    </motion.div>
  );
}

/**
 * Chapter 4, A Letter to You: a sheet folded in three that opens as it is
 * reached. On a personal link it is addressed to the guest by name, on a band of
 * tracing vellum; the couple sign it with their full names.
 */
export function PlLetter({ invitation: inv, type, guest }: { invitation: Invitation; type: EventType; guest?: InvitedGuest }) {
  const opened = useContext(DoorsOpenContext);
  const t = eventType(type);
  const nameSize = (n: string) => fitWords("clamp(38px, 12.4cqw, 50px)", n, "100cqw - 74px", 26);
  const place = inv.venueNameKm || inv.venueNameEn;

  return (
    <motion.div
      className="relative -mx-3 drop-shadow-[0_1px_1px_rgba(32,54,76,0.16)]"
      style={{ color: PL.ink }}
      initial="folded"
      whileInView={opened ? "open" : undefined}
      viewport={{ once: true, amount: 0.2 }}
    >
      <div className="pl-leaf pl-leaf-first relative z-1 px-3 pt-4 pb-7">
        <p>
          <span lang="km" className="block text-[14px] leading-[1.8]" style={{ color: PL.french }}>{guest ? "ជូនចំពោះ" : "ជូនចំពោះភ្ញៀវកិត្តិយស"}</span>
          <span lang="en" className="block font-serif text-[18px] italic" style={{ color: PL.french }}>{guest ? "Dear" : "Dear guest of honour,"}</span>
        </p>
        {guest && (
          <p className="relative -mx-7 mt-2 mb-1 bg-[linear-gradient(170deg,rgba(233,239,244,0.92),rgba(214,226,237,0.8))] px-7 py-2.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_1px_0_rgba(66,101,135,0.18),0_8px_12px_-10px_rgba(32,54,76,0.4)]">
            <span lang="km" className="block text-[18px] leading-[1.75] font-semibold wrap-anywhere">{guestNameKm(guest)}</span>
            <span lang="en" className={cn(script.className, "block text-[33px] leading-[1.12] wrap-anywhere")}>{guestNameEn(guest)}</span>
          </p>
        )}
        <p lang="km" className="mt-4 text-[15.5px] leading-[2.05]">{t.inviteKm}</p>
        <p lang="en" className="mt-4 font-serif text-[20px] leading-[1.5] text-pretty">{t.inviteEn}</p>
      </div>

      <Leaf
        order={1}
        className="px-3 pt-7 pb-8"
        below={
          <Leaf order={2} className="pl-leaf-last px-3 pt-6 pb-6">
            <div className="flex items-end gap-2">
              <p className="min-w-0 flex-1 text-[15px]">
                {inv.eventDate && (
                  <>
                    <span lang="km" className="block leading-[1.9]">{formatKhmerDate(inv.eventDate)}</span>
                    <span lang="en" className="block leading-[1.65]">{formatEnglishDate(inv.eventDate)}</span>
                  </>
                )}
                {inv.startTime && (
                  <>
                    <span lang="km" className="block leading-[1.9]">វេលា{formatTime(inv.startTime, "km")}</span>
                    <span lang="en" className="block leading-[1.65]">at {formatTime(inv.startTime, "en")}</span>
                  </>
                )}
                {place && (
                  <>
                    <span lang="km" className="mt-1 block leading-[1.9] font-semibold wrap-anywhere">{place}</span>
                    <span lang="en" className="mt-1 block leading-[1.65] font-semibold wrap-anywhere">{inv.venueNameEn || place}</span>
                  </>
                )}
              </p>
              <img src={ART.pressed} alt="" aria-hidden loading="lazy" className="-mr-2 -mb-2 w-[31%] max-w-32 shrink-0 mix-blend-multiply" />
            </div>
          </Leaf>
        }
      >
        <p className="flex flex-col">
          <span lang="km" className="font-moul text-[21px] leading-[1.9] wrap-anywhere">{inv.groomKm}</span>
          <span lang="en" className={cn(script.className, "leading-[1.08] wrap-anywhere")} style={{ fontSize: nameSize(inv.groomEn) }}>{inv.groomEn}</span>
          <span className="my-0.5 font-serif text-[21px] italic" style={{ color: PL.french }}><span lang="km">និង</span><span lang="en">and</span></span>
          <span lang="km" className="font-moul text-[21px] leading-[1.9] wrap-anywhere">{inv.brideKm}</span>
          <span lang="en" className={cn(script.className, "leading-[1.08] wrap-anywhere")} style={{ fontSize: nameSize(inv.brideEn) }}>{inv.brideEn}</span>
        </p>
        <InkRule className="mt-3 max-w-40" />
      </Leaf>
    </motion.div>
  );
}
