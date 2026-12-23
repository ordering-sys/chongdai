"use client";
/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */

import { useContext, useRef } from "react";
import { motion, useInView } from "motion/react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { cn } from "@/lib/cn";
import { DoorsOpenContext } from "@/modules/guest/components/reveal";
import { MadeWith } from "@/modules/guest/components/islands";
import { InkRule, LetterPaper } from "./art";
import { script } from "./fonts";
import { ART, PL, fitWords, type Names } from "./palette";

/** Seconds: when the pen touches down, how long it signs, how long it rules the line. */
const SIGN = { at: 0.5, names: 1.9, rule: 0.9 };

/**
 * Chapter 12, The Final Signature: the same desk after dark, the lamp on, and
 * the last sheet of the letter. The pen signs the couple's names, rules the one
 * blue line under them, and is laid down beside it.
 */
export function PlClosing({ names }: { names: Names }) {
  const opened = useContext(DoorsOpenContext);
  const reduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const signed = useInView(ref, { once: true, amount: 0.7 }) && opened;
  const t = (duration: number, delay: number, ease: "linear" | "easeInOut" = "linear") => (reduced ? { duration: 0 } : { duration, delay, ease });

  return (
    <section aria-label="សូមអរគុណ · Thank you" className="relative overflow-hidden" style={{ background: "#26394F" }}>
      <img src={ART.evening[1080]} srcSet={`${ART.evening[720]} 720w, ${ART.evening[1080]} 1080w`} sizes="(min-width: 480px) 480px, 100vw" alt="" aria-hidden loading="lazy" decoding="async" className="absolute inset-0 size-full object-cover" />
      <div className="relative px-4 pt-16 pb-[calc(84px+env(safe-area-inset-bottom))]">
        <LetterPaper className="rotate-[-0.8deg]">
          <div className="px-4 pt-7 pb-9">
            <h2 style={{ color: PL.deep }}>
              <span lang="km" className="block font-moul text-[23px] leading-[1.9]">សូមអរគុណ</span>
              <span lang="en" className="block font-serif text-[38px] leading-tight">Thank you</span>
            </h2>
            <p lang="km" className="mt-3 text-[15.5px] leading-[2.05]">សូមអរគុណយ៉ាងជ្រាលជ្រៅ ចំពោះវត្តមាន និងពរជ័យរបស់លោកអ្នក ដែលនឹងនៅក្នុងដួងចិត្តយើងខ្ញុំជានិច្ច។</p>
            <p lang="en" className="mt-3 font-serif text-[20px] leading-[1.5]">For your presence and your blessings, which we will keep like letters.</p>

            <div ref={ref} className="relative mt-9 mr-1 pb-14">
              <motion.div
                className="pl-write relative"
                initial={{ maskSize: "0% 100%" }}
                animate={signed ? { maskSize: "100% 100%" } : undefined}
                transition={t(SIGN.names, SIGN.at, "easeInOut")}
                style={{ color: PL.deep }}
              >
                <p lang="km" className="font-moul text-[clamp(20px,6.6cqw,27px)] leading-[1.95] wrap-anywhere">{names.groomKm} &amp; {names.brideKm}</p>
                <p lang="en" className={cn(script.className, "leading-[1.15] wrap-anywhere")} style={{ fontSize: fitWords("clamp(42px, 14cqw, 60px)", `${names.groomEn}_&_${names.brideEn}`, "100cqw - 148px", 34) }}>{names.groomEn} &amp; {names.brideEn}</p>
              </motion.div>
              <motion.span className="mt-1.5 block origin-left" initial={{ scaleX: 0 }} animate={signed ? { scaleX: 1 } : undefined} transition={t(SIGN.rule, SIGN.at + SIGN.names + 0.2, "easeInOut")}><InkRule /></motion.span>
              {/* The pen: its nib is the image's left end. Over the names, back for the line, then laid down. */}
              <motion.span
                aria-hidden
                className="pointer-events-none absolute bottom-14 left-0 block w-full"
                initial={{ x: "0%", y: -34, opacity: 0 }}
                animate={signed ? { x: ["0%", "0%", "92%", "0%", "98%", "34%"], y: [-34, -26, -30, 0, 0, 46], opacity: [0, 1, 1, 1, 1, 1] } : undefined}
                transition={reduced ? { duration: 0 } : { duration: 4.6, delay: 0.2, times: [0, 0.065, 0.48, 0.525, 0.72, 1], ease: "easeInOut" }}
              >
                <motion.img
                  src={ART.pen}
                  alt=""
                  loading="lazy"
                  className="absolute bottom-0 left-0 w-[72%] max-w-none origin-[0%_60%] drop-shadow-[0_7px_5px_rgba(32,54,76,0.36)]"
                  initial={{ rotate: -38 }}
                  animate={signed ? { rotate: [-38, -38, -4] } : undefined}
                  transition={reduced ? { duration: 0 } : { duration: 4.6, delay: 0.2, times: [0, 0.72, 1], ease: "easeInOut" }}
                />
              </motion.span>
            </div>
          </div>
        </LetterPaper>
        <div className="relative mt-3 flex items-end justify-center">
          <img src={ART.side} alt="" aria-hidden loading="lazy" className="pointer-events-none absolute -bottom-6 -left-[27cqw] w-[48cqw] max-w-none rotate-[8deg] brightness-[0.82] saturate-[0.9] drop-shadow-[0_12px_14px_rgba(12,22,36,0.5)]" />
          <MadeWith tone="dark" />
        </div>
      </div>
    </section>
  );
}
