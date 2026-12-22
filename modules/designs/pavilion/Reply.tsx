"use client";
/* eslint-disable @next/next/no-img-element -- the gift KHQR comes from Supabase Storage (a signed URL) */

import { useRef, type ReactNode } from "react";
import { motion, useInView } from "motion/react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { openGuestSheet } from "@/modules/guest/lib/open-sheet";
import { PAVILION_SEAL } from "./art";
import { PvMotes } from "./light";

const EASE = [0.16, 1, 0.3, 1] as const;
// Scenes play only once truly visible: the bottom strip is under the guest page's menu bar.

/**
 * The reply as a scene: a sealed ivory envelope that opens once it is well on
 * screen. The gold seal lifts, the flap folds back, and the reply card rises out
 * of it holding the RSVP button. The tap opens the shell's RSVP sheet.
 * Sizes are in cqw of the part's column; "reduce motion" shows it open.
 */
export function PvReplyEnvelope({ initials, children }: { initials: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const open = useInView(ref, { once: true, amount: 0.6, margin: "0px 0px -96px 0px" }) || !!reduce;
  const t = (delay: number, duration = 0.8) => (reduce ? { duration: 0 } : { duration, delay, ease: EASE });

  return (
    // 40cqw of room above the envelope for the card to rise into; the envelope is 50cqw tall.
    <div ref={ref} className="relative mx-auto mt-2 h-[92cqw] w-[74cqw] [perspective:900px]">
      {/* The envelope's back, its inside a deeper blush. */}
      <div className="absolute inset-x-0 top-[40cqw] h-[50cqw] rounded-[2.5cqw] bg-linear-to-b from-[#EFCFC6] to-[#F7E3DC] shadow-[0_22px_40px_-22px_rgba(126,44,65,0.5)]" />

      {/* The card inside: rises out once the flap is back. */}
      <motion.div
        className="absolute inset-x-[4cqw] top-[42cqw] z-[1] flex h-[46cqw] flex-col items-center justify-center rounded-[2cqw] border border-pv-gold/60 bg-[#FFFCF8] px-[4cqw] text-center shadow-[0_10px_24px_-12px_rgba(126,44,65,0.35)]"
        initial={false}
        animate={{ y: open ? "-38cqw" : "0cqw" }}
        transition={t(1.05, 1.1)}
        inert={!open}
      >
        <span aria-hidden className="pointer-events-none absolute inset-[1.6cqw] rounded-[1.4cqw] border border-pv-gold/35" />
        {children}
      </motion.div>

      {/* The front pocket, folded in from both sides and the bottom. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-[40cqw] z-[2] h-[50cqw] rounded-b-[2.5cqw]"
        style={{
          clipPath: "polygon(0 0, 50% 46%, 100% 0, 100% 100%, 0 100%)",
          background: "linear-gradient(180deg, #FBEDE7 0%, #F6E1D9 100%)",
          boxShadow: "inset 0 -1px 0 rgba(201,162,75,0.6)",
        }}
      >
        <svg viewBox="0 0 100 50" preserveAspectRatio="none" className="absolute inset-0 size-full">
          <path d="M0 0 L50 23 L100 0" fill="none" stroke="#C8A45C" strokeOpacity="0.7" strokeWidth="0.35" />
          <path d="M0 50 L38 18 M100 50 L62 18" fill="none" stroke="#C8A45C" strokeOpacity="0.35" strokeWidth="0.3" />
        </svg>
      </div>

      {/* The flap: folds back over the top, then falls behind the card. */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-[40cqw] h-[27cqw] origin-top"
        style={{ transformStyle: "preserve-3d" }}
        initial={false}
        animate={{ rotateX: open ? 180 : 0, zIndex: open ? 0 : 3 }}
        transition={{ ...t(0.35, 0.9), zIndex: { delay: reduce ? 0 : 0.75 } }}
      >
        <span
          className="absolute inset-0 block [backface-visibility:hidden]"
          style={{ clipPath: "polygon(0 0, 100% 0, 50% 100%)", background: "linear-gradient(180deg, #FFF6F1 0%, #F4DDD4 100%)" }}
        />
        <span
          className="absolute inset-0 block [backface-visibility:hidden] [transform:rotateX(180deg)]"
          // Drawn point-up, so once the flap has folded back its point stands up above the envelope.
          style={{ clipPath: "polygon(0 100%, 100% 100%, 50% 0)", background: "#EBC9BF" }}
        />
      </motion.div>

      {/* The gold seal at the flap's tip: lifts away first. */}
      <motion.span
        aria-hidden
        className="absolute top-[64cqw] left-1/2 z-[4] flex size-[15cqw] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white/40 font-serif text-[5.2cqw] text-pv-rose-dark italic shadow-[0_6px_14px_-4px_rgba(126,44,65,0.5),inset_0_2px_3px_rgba(255,248,220,0.6)]"
        style={{ background: PAVILION_SEAL }}
        initial={false}
        animate={open ? { opacity: 0, scale: 1.25, y: "-6cqw" } : { opacity: 1, scale: 1, y: "0cqw" }}
        transition={t(0, 0.5)}
      >
        {initials}
      </motion.span>
    </div>
  );
}

/**
 * The gift KHQR, wrapped: a gold satin ribbon with a bow across its frame.
 * Once it is well on screen the bow lifts and the ribbon slides apart, gold
 * dust rises, and the KHQR is there. Tapping it opens the gift sheet.
 */
export function PvGiftReveal({ qrUrl }: { qrUrl: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const open = useInView(ref, { once: true, amount: 0.7, margin: "0px 0px -96px 0px" }) || !!reduce;
  const t = (delay: number, duration = 0.9) => (reduce ? { duration: 0 } : { duration, delay, ease: EASE });
  const band = "absolute block bg-linear-to-b from-pv-gold-light via-pv-gold to-pv-gold-deep shadow-[0_2px_6px_rgba(126,44,65,0.3)]";

  return (
    <div ref={ref} className="relative mx-auto w-[52cqw]">
      {open && !reduce && <PvMotes count={10} className="-inset-x-[20cqw] -top-[10cqw]" />}
      <motion.button
        type="button"
        onClick={() => openGuestSheet("gift")}
        aria-label="ចំណងដៃ · Open the gift KHQR"
        whileTap={{ scale: 0.97 }}
        className="relative block w-full cursor-pointer rounded-2xl bg-linear-to-b from-pv-gold-light via-pv-gold to-pv-gold-deep p-[3px] shadow-[0_18px_34px_-16px_rgba(126,44,65,0.5)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-pv-gold"
      >
        <span className="block overflow-clip rounded-[14px] bg-pv-paper p-[3cqw]">
          <img src={qrUrl} alt="" className="aspect-square w-full rounded-lg bg-white object-contain" />
        </span>

        {/* The ribbon: each half slides out its own side. */}
        <span aria-hidden className="pointer-events-none absolute inset-0 block overflow-clip rounded-2xl">
          <motion.span className="absolute inset-0 block" initial={false} animate={{ x: open ? "-110%" : "0%" }} transition={t(0.45, 1.1)}>
            <span className={band + " inset-y-0 left-[calc(50%-4cqw)] w-[4cqw]"} />
            <span className={band + " top-[calc(50%-4cqw)] left-0 h-[8cqw] w-1/2"} />
          </motion.span>
          <motion.span className="absolute inset-0 block" initial={false} animate={{ x: open ? "110%" : "0%" }} transition={t(0.45, 1.1)}>
            <span className={band + " inset-y-0 left-1/2 w-[4cqw]"} />
            <span className={band + " top-[calc(50%-4cqw)] left-1/2 h-[8cqw] w-1/2"} />
          </motion.span>
        </span>
      </motion.button>

      {/* The bow: lifts off first. */}
      <motion.svg
        aria-hidden
        viewBox="0 0 80 50"
        className="pointer-events-none absolute top-1/2 left-1/2 w-[30cqw] -translate-x-1/2 -translate-y-1/2 drop-shadow-[0_4px_6px_rgba(126,44,65,0.3)]"
        initial={false}
        animate={open ? { opacity: 0, y: "-14cqw", scale: 1.15, rotate: -8 } : { opacity: 1, y: "0cqw", scale: 1, rotate: 0 }}
        transition={t(0, 0.7)}
      >
        <defs>
          <linearGradient id="bp-bow" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#F2DFAE" />
            <stop offset="0.5" stopColor="#C8A45C" />
            <stop offset="1" stopColor="#94702F" />
          </linearGradient>
        </defs>
        <path d="M40 25 C26 6 6 6 8 20 C10 32 28 30 40 25Z" fill="url(#bp-bow)" />
        <path d="M40 25 C54 6 74 6 72 20 C70 32 52 30 40 25Z" fill="url(#bp-bow)" />
        <path d="M37 27 L28 48 L34 45 L38 49 L40 29Z M43 27 L52 48 L46 45 L42 49 L40 29Z" fill="url(#bp-bow)" />
        <ellipse cx="40" cy="25" rx="6" ry="5.5" fill="#B8893A" stroke="#F2DFAE" strokeWidth="0.8" />
      </motion.svg>
    </div>
  );
}
