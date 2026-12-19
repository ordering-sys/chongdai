"use client";

import { motion, useReducedMotion } from "motion/react";
import { eventType } from "@/lib/event-types";
import type { Invitation, Template } from "@/lib/mock-data";
import { CoverGreeting } from "@/modules/guest/components/opening/CoverGreeting";
import type { InvitedGuest } from "@/modules/guest/lib/greeting";

const EASE = [0.22, 1, 0.36, 1] as const;
const last = (s: string) => s.split(" ").at(-1) || s;

/** A gold line with a small four-petal flower in the middle, like a carved rail. */
function Rail() {
  return (
    <span aria-hidden className="flex items-center gap-2 text-pv-gold-deep">
      <span className="h-px w-12 bg-gradient-to-r from-transparent to-pv-gold" />
      <svg viewBox="0 0 24 16" className="h-[14px] w-[21px]" fill="currentColor">
        {/* A small lotus: a pointed middle petal, two side petals, a base. */}
        <path d="M12 0c2.4 3 2.6 7 0 11-2.6-4-2.4-8 0-11Z" />
        <path d="M3 5c4 .3 7 2.6 8.4 6.8C7.4 11.6 4.4 9.6 3 5Zm18 0c-1.4 4.6-4.4 6.6-8.4 6.8C14 7.6 17 5.3 21 5Z" opacity=".8" />
        <path d="M5 13.2h14c-1.6 1.8-4.3 2.8-7 2.8s-5.4-1-7-2.8Z" />
      </svg>
      <span className="h-px w-12 bg-gradient-to-l from-transparent to-pv-gold" />
    </span>
  );
}

/**
 * Pavilion's middle of the doors: the heading and names on an ivory card crowned
 * with a pointed Khmer arch, and below the vines an open button that breathes,
 * sends out rings and gleams, so guests know to tap.
 */
export function PavilionDoorsContent({ invitation: inv, template, guest, opening }: { invitation: Invitation; template: Template; guest?: InvitedGuest; opening: boolean }) {
  const type = eventType(template.eventType);
  const out = { opacity: 0, y: -16, scale: 1.08 };
  const still = useReducedMotion() || opening;
  return (
    <>
      <motion.span
        className="absolute inset-x-0 top-[30.5%] flex justify-center px-5"
        initial={false}
        animate={opening ? out : { opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.45, ease: EASE }}
      >
        <span
          className="relative flex w-full max-w-[290px] flex-col items-center gap-0.5 rounded-[20px] border border-pv-gold bg-pv-paper px-5 pt-4 pb-3.5 text-center shadow-[0_18px_40px_-14px_rgba(126,44,65,0.45)] backdrop-blur-sm"
        >
          {/* A pointed Khmer arch crowning the card, like the arches carved on the doors. */}
          <svg aria-hidden viewBox="0 0 72 30" className="absolute -top-[25px] left-1/2 h-[30px] w-[72px] -translate-x-1/2 overflow-visible">
            <path d="M0 29.5C18 29.5 25 20 30 11 32 7 34 3 36 0c2 3 4 7 6 11 5 9 12 18.5 30 18.5" fill="var(--color-pv-paper)" stroke="var(--color-pv-gold)" strokeWidth="1" />
            <path d="M14 29.5c10-1 15-6 19-13 1-2 2-4 3-6.5 1 2.5 2 4.5 3 6.5 4 7 9 12 19 13" fill="none" stroke="var(--color-pv-gold)" strokeOpacity=".45" strokeWidth=".8" />
            <path d="M36 13c1.6 2 1.8 4.6 0 7.2-1.8-2.6-1.6-5.2 0-7.2Z" fill="var(--color-pv-gold)" />
          </svg>
          {/* Inner gold line, like the double rule of a printed card. */}
          <span aria-hidden className="pointer-events-none absolute inset-[5px] rounded-[16px] border border-pv-gold/45" />
        {guest && <CoverGreeting guest={guest} accent="var(--color-pv-rose)" />}
        <span lang="km" className="font-moul text-[15px] leading-[1.9] text-pv-rose">
          {type.headingKm}
        </span>
        <span lang="en" className="font-serif text-lg italic text-pv-gold-deep">
          {type.headingEn}
        </span>
        <Rail />
        <span lang="km" className="font-moul text-[21px] leading-[1.9] text-pv-rose-dark">
          {last(inv.groomKm)} <span className="text-base text-pv-gold-deep">និង</span> {last(inv.brideKm)}
        </span>
        <span lang="en" className="font-serif text-[28px] leading-tight italic text-pv-rose-dark">
          {last(inv.groomEn)} <span className="text-pv-gold-deep">&amp;</span> {last(inv.brideEn)}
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
          animate={still ? { y: 0 } : { y: [0, -4, 0] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
        >
          {/* Rings spreading from the button, one after the other. */}
          {!still &&
            [0, 1.2].map((delay) => (
              <motion.span
                key={delay}
                aria-hidden
                className="absolute inset-0 rounded-full border-2 border-pv-rose"
                initial={{ opacity: 0.55, scale: 1 }}
                animate={{ opacity: 0, scale: 1.45 }}
                transition={{ duration: 2.4, delay, repeat: Infinity, ease: "easeOut" }}
              />
            ))}
          <span className="relative flex min-h-11 items-center gap-2 overflow-hidden rounded-full border border-pv-gold-light bg-pv-rose px-6 text-[15px] leading-[1.7] text-white shadow-[0_8px_20px_-8px_rgba(126,44,65,0.6),inset_0_1px_0_rgba(255,255,255,0.25)]">
            {/* A gleam crossing the button now and then. */}
            {!still && (
              <motion.span
                aria-hidden
                className="absolute inset-y-0 -left-1/2 w-1/2 bg-[linear-gradient(100deg,transparent,rgba(255,255,255,0.35),transparent)]"
                animate={{ x: ["0%", "400%"] }}
                transition={{ duration: 1.4, repeat: Infinity, repeatDelay: 2.2, ease: "easeInOut" }}
              />
            )}
            <svg aria-hidden viewBox="0 0 24 24" className="relative size-[18px]" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              {/* A fingertip tapping. */}
              <path d="M9 11V5.5a1.5 1.5 0 0 1 3 0V10m0-.5a1.5 1.5 0 0 1 3 0v1m0 0a1.5 1.5 0 0 1 3 0V15a6 6 0 0 1-6 6h-1a6 6 0 0 1-4.9-2.6L4.6 15.6a1.5 1.5 0 0 1 2.4-1.8L9 16" />
            </svg>
            <span lang="km" className="relative">ចុចដើម្បីបើកលិខិត</span>
            <span lang="en" className="relative">Tap to open</span>
          </span>
        </motion.span>
      </motion.span>
    </>
  );
}
