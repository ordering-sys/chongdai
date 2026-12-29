"use client";
/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */

import { motion, type Transition } from "motion/react";
import { eventType } from "@/lib/event-types";
import { formatEnglishDate, formatKhmerDate } from "@/lib/khmer";
import type { Invitation, Template } from "@/lib/mock-data";
import type { DoorSide } from "@/modules/designs/types";
import { guestNameEn, guestNameKm, type InvitedGuest } from "@/modules/guest/lib/greeting";
import { PearlSeal, PearlStrand } from "./art";
import { OceanScene } from "./Ocean";
import { ART, OV, TIDE, fitWords } from "./palette";

/**
 * The Silk Tide, Ocean Vows' opening. The guest stands on a quiet shore looking
 * through white silk toward the horizon; the couple's names hang in the pale sky
 * and a mother-of-pearl seal, tied with a silk ribbon, waits on the water.
 *
 * On the tap (seconds):
 *   0.00–0.25  the seal gives under the finger and light crosses its nacre
 *   0.25–0.70  the ribbon slips loose either side, the seal lifts away, the words drift up
 *   0.70–2.00  the silk draws out to both sides on the breeze, the hibiscus in the
 *              foreground part, and the view moves gently toward the sea
 *   1.60–2.30  sunlight passes across the water
 *   2.30–3.10  the shore dissolves into the same shore on the page, where the couple
 *              stand in the pearl arch (./Hero takes over)
 * The timings are the manifest's `doors.opening`; "reduce motion" skips straight to the page.
 */

const ease = TIDE;
const at = (delay: number, duration: number, extra?: Partial<Transition>): Transition => ({ delay, duration, ease, ...extra });

/**
 * One silk drape, on each door: the photograph of chiffon lifted by the breeze,
 * pushed half off the outer edge so it frames the scene without crossing the
 * middle. A second, fainter drape behind it sways out of step, for depth. On the
 * tap the door slides away (the shared doors) while the silk billows outward.
 */
export function SilkPanel({ side, opening }: { side: DoorSide; accent: string; opening: boolean }) {
  const mirror = side === "right" ? "scaleX(-1)" : undefined;
  return (
    <span className="ov-silk-panel pointer-events-none absolute inset-0" style={{ transform: mirror }}>
      <motion.span
        className="absolute inset-y-0 left-0 block h-full"
        initial={false}
        animate={opening ? { x: "-75%", scaleX: 1.18, skewY: -2 } : { x: "0%", scaleX: 1, skewY: 0 }}
        transition={at(0.55, 1.5)}
        style={{ transformOrigin: "0 0" }}
      >
        <img src={ART.silk} alt="" className="ov-silk ov-silk-b absolute top-0 left-0 h-full w-auto max-w-none opacity-45" style={{ transform: "translateX(-46%)" }} />
        <img src={ART.silk} alt="" className="ov-silk absolute top-0 left-0 h-full w-auto max-w-none" style={{ translate: "-34% 0" }} />
      </motion.span>
    </span>
  );
}

const last = (s: string) => s.split(" ").at(-1) || s;
const initial = (s: string) => last(s).charAt(0).toUpperCase();

/** The middle of the cover: the ocean behind everything, the names in the sky, the seal on its ribbon, the hibiscus in front. */
export function TideContent({ invitation: inv, template, guest, opening }: { invitation: Invitation; template: Template; guest?: InvitedGuest; opening: boolean }) {
  const type = eventType(template.eventType);
  // Drift up and away a moment after the tap.
  const words = (delay: number) => ({
    initial: false as const,
    animate: opening ? { opacity: 0, y: -18, filter: "blur(2px)" } : { opacity: 1, y: 0, filter: "blur(0px)" },
    transition: at(0.2 + delay, 0.55),
  });
  return (
    <span className="absolute inset-0 block" style={{ color: OV.deep }}>
      {/* The shore, behind the silk (z -1 inside the cover button). It moves gently toward the sea, then dissolves into the page. */}
      <motion.span
        className="absolute inset-0 -z-10 block"
        initial={false}
        animate={opening ? { scale: 1.06, opacity: [1, 1, 0] } : { scale: 1, opacity: 1 }}
        transition={opening ? { scale: at(0.7, 1.7), opacity: { duration: 3.1, times: [0, 0.74, 1], ease: "easeInOut" } } : { duration: 0 }}
      >
        <OceanScene eager />
        {/* A soft pearl haze over the sky so the names read, and over the sand for the label. */}
        <span className="absolute inset-x-0 top-0 h-[55%] bg-linear-to-b from-[#FCFBF7]/70 via-[#FCFBF7]/35 to-transparent" />
        <span className="absolute inset-x-0 bottom-0 h-[30%] bg-linear-to-t from-[#F7F2E9]/75 to-transparent" />
        {/* The sun coming through as the silk opens. */}
        <motion.span
          className="absolute -inset-1/4 block"
          style={{ background: "radial-gradient(40% 30% at 70% 30%, rgba(255,248,230,0.75), transparent 70%)" }}
          initial={false}
          animate={opening ? { opacity: [0, 1, 0], x: ["-12%", "0%", "12%"] } : { opacity: 0 }}
          transition={opening ? { delay: 1.5, duration: 1.1, ease: "easeInOut" } : { duration: 0 }}
        />
      </motion.span>

      {/* Words, then the seal: at 63 % of the height, or lower when a long name needs the room. */}
      <span className="absolute inset-0 flex flex-col">
      <span className="flex min-h-[calc(63%-62px)] flex-none flex-col items-center px-8 pt-[max(9vh,44px)] pb-3 text-center [@media(max-height:480px)]:pt-7 [@media(max-height:480px)]:pb-0">
        {guest && (
          <motion.span {...words(0)} className="mb-3 flex flex-col items-center">
            <span lang="km" className="text-[12.5px] leading-[1.8] opacity-80">សូមគោរពអញ្ជើញ</span>
            <span lang="km" className="font-moul text-[15px] leading-[1.9] break-words" style={{ color: OV.lagoonInk }}>{guestNameKm(guest)}</span>
            <span lang="en" className="text-[13px] opacity-80">Dear</span>
            <span lang="en" className="font-serif text-[clamp(16px,4.8vw,19px)] leading-snug italic break-words" style={{ color: OV.lagoonInk }}>{guestNameEn(guest)}</span>
          </motion.span>
        )}
        <motion.span {...words(0.04)} className="flex flex-col items-center">
          <span lang="km" className="font-moul text-[14px] leading-[1.9]" style={{ color: OV.lagoonInk }}>{type.headingKm}</span>
          <span lang="en" className="font-serif text-[18px] italic" style={{ color: OV.lagoonInk }}>{type.headingEn}</span>
        </motion.span>
        <motion.span {...words(0.08)} className="mt-2 flex w-full flex-col items-center">
          <span lang="km" className="font-moul text-[clamp(22px,7.4vw,30px)] leading-[1.75] break-words">
            {last(inv.groomKm)} <span className="font-khmer text-[0.7em]" style={{ color: OV.champagneInk }}>&amp;</span> {last(inv.brideKm)}
          </span>
          <span lang="en" className="font-serif leading-[1.1] wrap-anywhere" style={{ fontSize: fitWords("clamp(30px, min(11vw, 9vh), 46px)", `${last(inv.groomEn)} ${last(inv.brideEn)}`) }}>
            {last(inv.groomEn)} <span className="italic" style={{ color: OV.champagneInk }}>&amp;</span> {last(inv.brideEn)}
          </span>
        </motion.span>
        {inv.eventDate && (
          <motion.span {...words(0.12)} className="mt-3 flex flex-col items-center">
            <span lang="km" className="text-[14px] leading-[1.8]">{formatKhmerDate(inv.eventDate)}</span>
            <span lang="en" className="text-[15px]">{formatEnglishDate(inv.eventDate)}</span>
          </motion.span>
        )}
      </span>

      {/* The silk ribbon across the water, tied through the seal; it slips loose to both sides on the tap. */}
      <span className="relative mt-[62px] block h-0 flex-none [@media(max-height:480px)]:mt-[44px] [@media(max-height:480px)]:-mx-[20%] [@media(max-height:480px)]:scale-[0.72]">
        {(["left", "right"] as const).map((side) => (
          <motion.span
            key={side}
            className="absolute top-0 block h-[7px] w-1/2 -translate-y-1/2"
            style={{
              [side]: 0,
              background: "linear-gradient(180deg, rgba(255,255,255,0.95), rgba(240,236,228,0.9) 55%, rgba(205,212,208,0.85))",
              boxShadow: "0 2px 6px rgba(18,63,75,0.18)",
              transformOrigin: side === "left" ? "0 50%" : "100% 50%",
            }}
            initial={false}
            animate={opening ? { x: side === "left" ? "-70%" : "70%", opacity: 0, scaleY: 0.6 } : { x: "0%", opacity: 1, scaleY: 1 }}
            transition={at(0.25, 0.6)}
          />
        ))}
        <span className="absolute left-1/2 top-0 block -translate-x-1/2 -translate-y-1/2">
          <motion.span
            className="relative block"
            initial={false}
            animate={opening ? { scale: [1, 0.93, 1.06, 0.9], y: [0, 2, -6, -40], opacity: [1, 1, 1, 0] } : { scale: 1, y: 0, opacity: 1 }}
            transition={opening ? { duration: 0.95, times: [0, 0.22, 0.5, 1], ease: "easeOut" } : { duration: 0 }}
          >
            {!opening && <span aria-hidden className="ov-seal-hint absolute inset-[-6px] rounded-full border-2 border-white/80" />}
            <PearlSeal initials={`${initial(inv.groomEn)}&${initial(inv.brideEn)}`} size={104} sheenClassName={opening ? "ov-seal-sheen" : undefined} />
          </motion.span>
        </span>
        <motion.span
          className="absolute top-[70px] left-1/2 flex min-h-11 -translate-x-1/2 items-center rounded-full bg-[#FCFBF7]/85 px-5 text-[13px] whitespace-nowrap shadow-[0_4px_14px_rgba(18,63,75,0.12)] backdrop-blur-[2px]"
          style={{ color: OV.deep }}
          initial={false}
          animate={opening ? { opacity: 0, y: 8 } : { opacity: 1, y: 0 }}
          transition={at(0.1, 0.35)}
        >
          <span lang="km" className="leading-[1.7]">ចុចលើត្រា ដើម្បីបើក</span>
          <span lang="en">Tap the seal to open</span>
        </motion.span>
      </span>
      </span>

      {/* Pearls caught in the silk at the top, and the hibiscus in the foreground, parting as it opens. */}
      <motion.span
        className="absolute inset-x-[6%] -top-[2%] block [@media(max-height:480px)]:hidden"
        initial={false}
        animate={opening ? { y: "-120%", opacity: 0 } : { y: "0%", opacity: 1 }}
        transition={at(0.6, 1.1)}
      >
        <PearlStrand className="w-full opacity-90" />
      </motion.span>
      {(["left", "right"] as const).map((side) => (
        <motion.img
          key={side}
          src={side === "left" ? ART.hibiscus : ART.hibiscusSide}
          alt=""
          className="absolute bottom-[-7%] w-[58%] max-w-[min(280px,34vh)] drop-shadow-[0_12px_18px_rgba(18,63,75,0.25)]"
          style={{ [side]: "-20%", rotate: side === "left" ? -18 : -30 }}
          initial={false}
          animate={opening ? { x: side === "left" ? "-45%" : "45%", y: "14%", opacity: 0.4 } : { x: "0%", y: "0%", opacity: 1 }}
          transition={at(0.65, 1.3)}
        />
      ))}
    </span>
  );
}
