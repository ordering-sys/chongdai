"use client";
/* eslint-disable @next/next/no-img-element -- host photos (Supabase signed URLs) and static art */

import { useContext, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { cn } from "@/lib/cn";
import { eventType, type EventType } from "@/lib/event-types";
import { formatEnglishDate, formatKhmerDate } from "@/lib/khmer";
import { DoorsOpenContext } from "@/modules/guest/components/reveal";
import { Crest, GABLE_OPENING, GableFrame, GoldRule, Medallion, SILK, TeakBoard } from "./art";
import { KhPhotoButton } from "./Gallery";
import { KhPetals, useScenePause } from "./Petals";
import { ART, GRACE, KH, fitWords, initials } from "./palette";

type Names = { groomKm: string; brideKm: string; groomEn: string; brideEn: string };

/** A carved teak column at the side of the courtyard, with a gold fillet down its inner face. */
function Column({ side }: { side: "left" | "right" }) {
  return (
    <span
      aria-hidden
      className={cn("absolute inset-y-0 block w-3.5 min-[400px]:w-4.5", side === "left" ? "left-0" : "right-0")}
      style={{
        backgroundColor: KH.rosewood,
        backgroundImage: `linear-gradient(${side === "left" ? "90deg" : "270deg"}, rgba(10,4,2,0.55), rgba(255,214,160,0.12) 55%, rgba(10,4,2,0.35)), url(${ART.teak})`,
        backgroundSize: "auto, cover",
        boxShadow: `${side === "left" ? "-1px" : "1px"} 0 0 ${KH.champagne} inset, 0 0 18px rgba(10,4,2,0.55)`,
      }}
    />
  );
}

/**
 * Chapter 2, The Couple: the courtyard the gates open onto. Emerald silk walls
 * between teak columns, a teak lintel with golden shower hanging from it,
 * morning sun slanting across, and the couple under a Khmer gable with their
 * names and the date beneath. Behind a real cover the scene waits for the gates
 * to part (about 2.2 s), then the gable rises out of the light and the words
 * follow. Scrolling drifts the courtyard slower than the page.
 */
export function KhHero({ names, date, type, photo, alt }: { names: Names; date: string; type: EventType; photo?: string; alt: string }) {
  const opened = useContext(DoorsOpenContext);
  const reduced = useReducedMotion();
  const [coverAtMount] = useState(() => !opened);
  const wait = coverAtMount ? 2.2 : 0.15;
  const ref = useRef<HTMLElement>(null);
  useScenePause(ref);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const drift = useTransform(scrollYProgress, [0, 1], ["0%", "16%"]);
  const fade = useTransform(scrollYProgress, [0, 0.75], [1, 0]);
  const t = eventType(type);
  const [failed, setFailed] = useState(false);
  const hasPhoto = !!photo && !failed;

  // Same props either way (reduced motion only learns its value after hydration); "reduce motion" makes it instant.
  const rise = (delay: number, y = 22) => ({
    initial: { opacity: 0, y, filter: "blur(6px)" },
    animate: opened ? { opacity: 1, y: 0, filter: "blur(0px)" } : undefined,
    transition: reduced ? { duration: 0 } : { delay: wait + delay, duration: 1, ease: GRACE },
  });

  return (
    <section ref={ref} aria-label={`${names.groomEn} & ${names.brideEn}`} className="relative h-dvh min-h-160 overflow-hidden" style={SILK}>
      <motion.div aria-hidden className="absolute inset-0" style={reduced ? undefined : { y: drift }}>
        {/* Morning sun from the upper left, and its beams through the carving. */}
        <span className="absolute inset-0" style={{ background: "radial-gradient(75% 55% at 18% 0%, rgba(255,226,170,0.32), transparent 70%), radial-gradient(60% 40% at 50% 46%, rgba(255,236,200,0.12), transparent 70%)" }} />
        <span className="kh-rays absolute inset-[-15%]" />
        {/* The foot of the courtyard warming into the parchment of the next chapter. */}
        <span className="absolute inset-x-0 bottom-0 h-[12%] bg-linear-to-t from-[#F7EEDB] to-transparent" />
      </motion.div>
      <Column side="left" />
      <Column side="right" />

      {/* Golden shower hanging from behind the lintel: each spray's natural end faces the middle, its cut end is off screen. */}
      <img src={ART.spraySmall} alt="" aria-hidden className={cn("pointer-events-none absolute top-6.5 left-[-14%] w-[52%] max-w-62.5 drop-shadow-[0_10px_14px_rgba(10,4,2,0.45)]", reduced ? "-scale-x-100" : "kh-sway-flip")} />
      <img src={ART.spraySmall} alt="" aria-hidden className={cn("pointer-events-none absolute top-6.5 right-[-14%] w-[52%] max-w-62.5 drop-shadow-[0_10px_14px_rgba(10,4,2,0.45)]", !reduced && "kh-sway kh-sway-b")} />
      <div className="absolute inset-x-0 top-0">
        <TeakBoard className="h-10.5">
          <Crest className="absolute -bottom-4.5 left-1/2 w-5.5 -translate-x-1/2 drop-shadow-[0_2px_3px_rgba(10,4,2,0.5)]" />
        </TeakBoard>
      </div>

      <motion.div className="relative flex h-full flex-col items-center px-8 pt-[max(14vh,96px)] pb-12 text-center" style={reduced ? undefined : { opacity: fade }}>
        {/* The couple in the doorway under the gable. Ornaments stay on the frame, never over their faces. */}
        <motion.div {...rise(0, 40)} className="relative w-[min(68vw,272px)] [@media(max-height:720px)]:w-[min(50vw,200px)]">
          <div className="relative aspect-10/17 drop-shadow-[0_18px_28px_rgba(6,20,16,0.55)]">
            <div className="absolute overflow-hidden bg-[#0E3A30]" style={GABLE_OPENING}>
              {hasPhoto ? (
                <KhPhotoButton index={0} inset className="relative size-full">
                  <img src={photo} alt={alt} onError={() => setFailed(true)} className="size-full object-cover object-[50%_28%]" />
                </KhPhotoButton>
              ) : (
                // No photo yet: the couple's seal on emerald silk.
                <span className="flex size-full items-center justify-center" style={SILK}>
                  <Medallion size={96} monogram={initials(names.groomEn, names.brideEn)} />
                </span>
              )}
            </div>
            <GableFrame id="kh-hero-gable" />
          </div>
        </motion.div>

        <div className="mt-auto flex w-full flex-col items-center">
          <motion.p {...rise(0.45, 14)} className="flex flex-col items-center">
            <span lang="km" className="font-moul text-[13px] leading-[1.9]" style={{ color: KH.champagne }}>{t.headingKm}</span>
            <span lang="en" className="text-[10.5px] tracking-[0.34em] uppercase" style={{ color: KH.softGold }}>{t.headingEn}</span>
          </motion.p>
          <motion.h1 {...rise(0.6, 16)} className="mt-1.5 flex w-full flex-col items-center [text-shadow:0_2px_10px_rgba(6,20,16,0.55)]" style={{ color: KH.parchment }}>
            <span lang="km" className="font-moul text-[clamp(20px,6.4vw,27px)] leading-[1.8] wrap-break-word">
              {names.groomKm} <span className="font-khmer text-[0.72em]" style={{ color: KH.champagne }}>&amp;</span> {names.brideKm}
            </span>
            <span lang="en" className="font-serif leading-[1.12] wrap-anywhere" style={{ fontSize: fitWords("clamp(32px, 10vw, 44px)", `${names.groomEn} ${names.brideEn}`, "min(100vw, 480px) - 64px") }}>
              {names.groomEn} <span className="italic" style={{ color: KH.champagne }}>&amp;</span> {names.brideEn}
            </span>
          </motion.h1>
          {date && (
            <motion.p {...rise(0.8, 10)} className="mt-1 flex flex-col items-center" style={{ color: KH.softGold }}>
              <GoldRule className="mb-2 w-32" color={KH.champagne} />
              <span lang="km" className="text-[14.5px] leading-[1.8]">{formatKhmerDate(date)}</span>
              <span lang="en" className="text-[12px] tracking-[0.3em] uppercase">{formatEnglishDate(date)}</span>
            </motion.p>
          )}
          {/* A quiet cue that the story continues below. */}
          <motion.span {...rise(1.1, 0)} aria-hidden className="mt-5 flex flex-col items-center gap-1" style={{ color: KH.champagne }}>
            <span className="h-8 w-px bg-linear-to-b from-transparent to-current" />
            <span className="size-1.5 rotate-45 bg-current" />
          </motion.span>
        </div>
      </motion.div>
      <KhPetals count={5} />
    </section>
  );
}
