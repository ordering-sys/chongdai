"use client";
/* eslint-disable @next/next/no-img-element -- host photos (Supabase signed URLs) and static art */

import { useContext, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { eventType, type EventType } from "@/lib/event-types";
import { formatEnglishDate, formatKhmerDate } from "@/lib/khmer";
import { DoorsOpenContext } from "@/modules/guest/components/reveal";
import { ARCH_CLIP, ARCH_OPENING, PearlArch, Scallop } from "./art";
import { OvPhotoButton } from "./Gallery";
import { OceanScene } from "./Ocean";
import { ART, OV, TIDE, fitWords } from "./palette";

type Names = { groomKm: string; brideKm: string; groomEn: string; brideEn: string };

/**
 * Chapter 2, Our Moment: the shore the cover showed, with the couple standing in
 * the pearl arch over the water and their names on the sand. When the cover
 * dissolves the guest is already looking at this scene; the view settles back
 * from the cover's push-in, the arch rises out of the sea mist, then the names
 * and date appear. Scrolling drifts the shore slower than the page.
 */
export function OvHero({ names, date, type, photo, alt }: { names: Names; date: string; type: EventType; photo?: string; alt: string }) {
  const opened = useContext(DoorsOpenContext);
  const reduced = useReducedMotion();
  // Behind a real cover the scene waits for it to dissolve; in previews (no cover) it plays at once.
  const [coverAtMount] = useState(() => !opened);
  const wait = coverAtMount ? 2.2 : 0.15;
  const show = opened;
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const drift = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const t = eventType(type);
  const [failed, setFailed] = useState(false);
  const hasPhoto = !!photo && !failed;

  // Same props either way (reduced motion only learns its value after hydration); "reduce motion" just makes it instant.
  const rise = (delay: number, y = 22) => ({
    initial: { opacity: 0, y, filter: "blur(6px)" },
    animate: show ? { opacity: 1, y: 0, filter: "blur(0px)" } : undefined,
    transition: reduced ? { duration: 0 } : { delay: wait + delay, duration: 0.9, ease: TIDE },
  });

  return (
    <section ref={ref} aria-label={`${names.groomEn} & ${names.brideEn}`} className="relative h-dvh min-h-[600px] overflow-hidden">
      <motion.div className="absolute inset-0" style={reduced ? undefined : { y: drift }}>
        <motion.div
          className="absolute inset-0"
          initial={reduced || !coverAtMount ? false : { scale: 1.06 }}
          animate={show ? { scale: 1 } : undefined}
          transition={{ delay: 2.0, duration: 4, ease: TIDE }}
        >
          <OceanScene eager />
        </motion.div>
        <span aria-hidden className="absolute inset-x-0 top-0 h-[30%] bg-linear-to-b from-[#FCFBF7]/55 to-transparent" />
        <span aria-hidden className="absolute inset-x-0 bottom-0 h-[42%] bg-linear-to-t from-[#FCFBF7] via-[#FCFBF7]/80 to-transparent" />
      </motion.div>

      <motion.div className="relative flex h-full flex-col items-center px-6 pt-[max(9vh,64px)] pb-10 text-center" style={reduced ? undefined : { opacity: fade }} >
        {/* The pearl arch, the couple inside it, a hibiscus spray tucked at its foot (never over their faces). */}
        <motion.div {...rise(0, 40)} className="relative w-[min(64vw,250px)] [@media(max-height:680px)]:w-[min(52vw,200px)]">
          <div className="relative aspect-[5/7] [mask-image:linear-gradient(to_bottom,#000_82%,transparent)]">
            <div className="absolute overflow-hidden bg-[#E5F2F0]" style={{ ...ARCH_OPENING, clipPath: ARCH_CLIP }}>
              {hasPhoto ? (
                <OvPhotoButton index={0} inset className="relative size-full">
                  <img src={photo} alt={alt} onError={() => setFailed(true)} className="size-full object-cover object-[50%_30%]" />
                </OvPhotoButton>
              ) : (
                // No photo yet: the shell monogram on sea mist.
                <span className="flex size-full flex-col items-center justify-center gap-2" style={{ color: OV.lagoon }}>
                  <Scallop className="w-[34%]" strokeWidth={1.6} />
                  <span lang="en" className="lang-both font-serif text-3xl italic">{names.groomEn.charAt(0)}&amp;{names.brideEn.charAt(0)}</span>
                </span>
              )}
            </div>
            <PearlArch id="ov-hero-arch" className="absolute inset-0 size-full" />
          </div>
          <img src={ART.hibiscusSmall} alt="" aria-hidden className="pointer-events-none absolute -bottom-[9%] -left-[22%] w-[52%] -rotate-12 drop-shadow-[0_10px_14px_rgba(18,63,75,0.22)]" />
          <img src={ART.hibiscusSmall} alt="" aria-hidden className="pointer-events-none absolute -right-[12%] -bottom-[4%] w-[30%] rotate-[24deg] drop-shadow-[0_8px_12px_rgba(18,63,75,0.2)]" />
        </motion.div>

        <div className="mt-auto flex w-full flex-col items-center" style={{ color: OV.deep }}>
          <motion.p {...rise(0.45, 14)} className="flex flex-col items-center">
            <span lang="km" className="font-moul text-[13px] leading-[1.9]" style={{ color: OV.lagoon }}>{t.headingKm}</span>
            <span lang="en" className="text-[11px] tracking-[0.34em] uppercase" style={{ color: OV.lagoon }}>{t.headingEn}</span>
          </motion.p>
          <motion.h1 {...rise(0.6, 16)} className="mt-2 flex w-full flex-col items-center">
            <span lang="km" className="font-moul text-[clamp(20px,6.6vw,27px)] leading-[1.8] break-words">
              {names.groomKm} <span className="font-khmer text-[0.75em]" style={{ color: OV.champagneInk }}>&amp;</span> {names.brideKm}
            </span>
            <span lang="en" className="font-serif leading-[1.12] wrap-anywhere" style={{ fontSize: fitWords("clamp(32px, 10vw, 44px)", `${names.groomEn} ${names.brideEn}`) }}>
              {names.groomEn} <span className="italic" style={{ color: OV.champagneInk }}>&amp;</span> {names.brideEn}
            </span>
          </motion.h1>
          {date && (
            <motion.p {...rise(0.8, 10)} className="mt-2 flex flex-col items-center">
              <span lang="km" className="text-[14.5px] leading-[1.8]">{formatKhmerDate(date)}</span>
              <span lang="en" className="text-[12px] tracking-[0.3em] uppercase">{formatEnglishDate(date)}</span>
            </motion.p>
          )}
          {/* A quiet cue that the story continues below. */}
          <motion.span {...rise(1.1, 0)} aria-hidden className="mt-5 flex flex-col items-center gap-1" style={{ color: OV.lagoon }}>
            <span className="h-8 w-px bg-linear-to-b from-transparent to-current" />
            <span className="size-1.5 rounded-full bg-current" />
          </motion.span>
        </div>
      </motion.div>
    </section>
  );
}
