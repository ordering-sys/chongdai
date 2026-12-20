"use client";

import { motion } from "motion/react";
import { usePavilionReducedMotion } from "./usePavilionMotion";
import { eventType } from "@/lib/event-types";
import type { Invitation, Template } from "@/lib/mock-data";
import { CoverGreeting } from "@/modules/guest/components/opening/CoverGreeting";
import type { InvitedGuest } from "@/modules/guest/lib/greeting";
import { PvAnd } from "./icons";

const EASE = [0.22, 1, 0.36, 1] as const;
const last = (s: string) => s.split(" ").at(-1) || s;

/**
 * A carved gold rule, like the kbach on the doors: tapering lines that end in
 * small curls, and a pointed bud between two leaves in the middle.
 */
function Rail() {
  return (
    <svg aria-hidden viewBox="0 0 140 16" className="h-[14px] w-[124px] text-pv-gold-deep" fill="none" stroke="currentColor" strokeLinecap="round">
      {/* Tapering lines, thin at the ends. */}
      <path d="M8 8h46M86 8h46" strokeWidth=".8" strokeOpacity=".7" />
      {/* Curls at both ends. */}
      <path d="M12 8c-3.5 0-5-3-2.6-4.6C11.5 2 14 3.6 13 6" strokeWidth=".9" />
      <path d="M128 8c3.5 0 5-3 2.6-4.6C128.5 2 126 3.6 127 6" strokeWidth=".9" />
      {/* Leaves curling out from the bud. */}
      <path d="M62 8c-2.6-3.2-6-3.6-8.4-1.2 2.4 2.6 5.8 2.6 8.4 1.2ZM78 8c2.6-3.2 6-3.6 8.4-1.2-2.4 2.6-5.8 2.6-8.4 1.2Z" fill="currentColor" stroke="none" fillOpacity=".85" />
      {/* The pointed bud. */}
      <path d="M70 1.5c2.6 2.6 3.4 5.4 0 11-3.4-5.6-2.6-8.4 0-11Z" fill="currentColor" stroke="none" />
      <circle cx="70" cy="14.4" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

/**
 * Pavilion's middle of the doors: the heading and names on an ivory card crowned
 * with a pointed Khmer arch, and below the vines a gently lit invitation to tap.
 */
export function PavilionDoorsContent({ invitation: inv, template, guest, opening }: { invitation: Invitation; template: Template; guest?: InvitedGuest; opening: boolean }) {
  const type = eventType(template.eventType);
  const out = { opacity: 0, y: -16, scale: 1.08 };
  const still = usePavilionReducedMotion() || opening;
  return (
    <>
      <motion.span
        className="absolute inset-x-0 top-[30.5%] flex justify-center px-5"
        initial={false}
        animate={opening ? out : { opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.45, ease: EASE }}
      >
        <span
          className="relative flex w-full max-w-[304px] flex-col items-center rounded-[22px] border border-pv-gold bg-pv-paper px-5 py-[clamp(16px,2.8dvh,24px)] text-center wrap-anywhere shadow-[0_10px_24px_-12px_rgba(96,47,35,0.36)]"
        >
          {/* A pointed Khmer arch crowning the card, like the arches carved on the doors. */}
          <svg aria-hidden viewBox="0 0 72 30" className="absolute -top-[25px] left-1/2 h-[30px] w-[72px] -translate-x-1/2 overflow-visible">
            <path d="M0 29.5C18 29.5 25 20 30 11 32 7 34 3 36 0c2 3 4 7 6 11 5 9 12 18.5 30 18.5" fill="var(--color-pv-paper)" stroke="var(--color-pv-gold)" strokeWidth="1" />
            <path d="M14 29.5c10-1 15-6 19-13 1-2 2-4 3-6.5 1 2.5 2 4.5 3 6.5 4 7 9 12 19 13" fill="none" stroke="var(--color-pv-gold)" strokeOpacity=".45" strokeWidth=".8" />
            <path d="M36 13c1.6 2 1.8 4.6 0 7.2-1.8-2.6-1.6-5.2 0-7.2Z" fill="var(--color-pv-gold)" />
          </svg>
          {/* Inner gold line, like the double rule of a printed card. */}
          <span aria-hidden className="pointer-events-none absolute inset-[6px] rounded-[16px] border border-pv-gold/40" />
          {guest && <CoverGreeting guest={guest} accent="var(--color-pv-rose)" />}
          <span lang="km" className="font-moul text-[15px] leading-[1.9] text-[#805e26]">
            {type.headingKm}
          </span>
          <span lang="en" className="font-serif text-[13px] leading-5 font-medium tracking-[0.14em] text-[#805e26] uppercase">
            {type.headingEn}
          </span>
          <span className="my-1.5"><Rail /></span>
          <span lang="km" className="font-moul text-[clamp(20px,5.8vw,24px)] leading-[1.85] text-pv-rose-dark">
            {last(inv.groomKm)} <span className="mx-1 text-base text-pv-gold-deep">និង</span> {last(inv.brideKm)}
          </span>
          <span lang="en" className="font-serif text-[clamp(27px,8vw,33px)] leading-[1.18] text-pv-rose-dark italic">
            <span className="block">{last(inv.groomEn)}</span>
            <PvAnd className="block leading-none" />
            <span className="block">{last(inv.brideEn)}</span>
          </span>
        </span>
      </motion.span>

      {/* On the cross rail between the handles and the lower panels. */}
      <motion.span
        className="absolute inset-x-0 top-[86%] flex -translate-y-1/2 justify-center"
        initial={false}
        animate={opening ? { opacity: 0, scale: 0.9 } : { opacity: 1, scale: 1 }}
        transition={{ duration: 0.35, ease: EASE }}
      >
        <motion.span
          className="relative flex"
          // A slow breath so guests see the button is the way in.
          initial={false}
          animate={still ? { scale: 1 } : { scale: [1, 1.025, 1] }}
          transition={still ? { duration: 0 } : { duration: 3, repeat: Infinity, ease: "easeInOut" }}
        >
          <span className="relative flex min-h-12 items-center justify-center gap-2.5 overflow-hidden rounded-full border border-pv-gold-light bg-linear-to-b from-pv-rose to-pv-rose-dark px-7 py-2 text-[15px] leading-[1.7] text-pv-paper shadow-[0_5px_12px_-5px_rgba(73,27,33,0.5)] ring-1 ring-pv-gold/70 transition-[scale,filter] duration-150 motion-reduce:transition-none [button:active_&]:brightness-90 motion-safe:[button:active_&]:scale-95">
            {/* A gleam crossing the button now and then. */}
            {!still && (
              <motion.span
                aria-hidden
                className="absolute inset-y-0 -left-1/2 w-1/2 bg-[linear-gradient(110deg,transparent,rgba(255,239,200,0.2),transparent)]"
                animate={{ x: ["0%", "300%"] }}
                transition={{ duration: 1.5, delay: 1.5, repeat: Infinity, repeatDelay: 4.5, ease: "easeInOut" }}
              />
            )}
            <svg aria-hidden viewBox="0 0 24 24" className="relative size-5 shrink-0 text-pv-gold-light" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              {/* A fingertip tapping. */}
              <path d="M9 11V5.5a1.5 1.5 0 0 1 3 0V10m0-.5a1.5 1.5 0 0 1 3 0v1m0 0a1.5 1.5 0 0 1 3 0V15a6 6 0 0 1-6 6h-1a6 6 0 0 1-4.9-2.6L4.6 15.6a1.5 1.5 0 0 1 2.4-1.8L9 16" />
            </svg>
            <span lang="km" className="relative">ចុចដើម្បីបើកលិខិត</span>
            <span lang="en" className="relative font-serif text-[17px]">Tap to open</span>
          </span>
        </motion.span>
      </motion.span>
    </>
  );
}
