"use client";
/* eslint-disable @next/next/no-img-element -- host photos (Supabase signed URLs) and static art */

import { useContext, useRef, useState } from "react";
import { motion, useTransform } from "motion/react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { eventType, type EventType } from "@/lib/event-types";
import { formatEnglishDate, formatKhmerDate } from "@/lib/khmer";
import { DoorsOpenContext } from "@/modules/guest/components/reveal";
import { ArchFlowers, GlassArch, Hairline } from "./art";
import { OmPhotoButton } from "./Viewer";
import { OmPetals, useScenePause } from "./Petals";
import { ART, DRIFT, OM, conservatorySrcSet, fitWords } from "./palette";
import { useSceneProgress } from "./useSceneProgress";

type Names = { groomKm: string; brideKm: string; groomEn: string; brideEn: string };

/**
 * Chapter 2, The Orchid Conservatory. The same walk the guest saw through the
 * gate, now open to them: the view moves a little forward, the mist parts to
 * both sides, and the couple appear under the glasshouse arch with their names
 * below. The scene itself is there from the first paint (it is what shows
 * between the bars); only the couple wait for the gate.
 */
export function OmHero({ names, date, type, photo, alt }: { names: Names; date: string; type: EventType; photo?: string; alt: string }) {
  const opened = useContext(DoorsOpenContext);
  const reduced = useReducedMotion();
  const [coverAtMount] = useState(() => !opened);
  const wait = coverAtMount ? 1.7 : 0.1;
  const ref = useRef<HTMLElement>(null);
  useScenePause(ref);
  const drift = useTransform(useSceneProgress(ref, "top"), [0, 1], ["0%", "12%"]);
  const t = eventType(type);
  const [failed, setFailed] = useState(false);
  const hasPhoto = !!photo && !failed;

  // Same props either way (reduced motion only learns its value after hydration); "reduce motion" makes it instant.
  const appear = (delay: number, y = 18) => ({
    initial: { opacity: 0, y },
    animate: opened ? { opacity: 1, y: 0 } : undefined,
    transition: reduced ? { duration: 0 } : { delay: wait + delay, duration: 1.1, ease: DRIFT },
  });
  const part = (x: string) => ({
    initial: false as const,
    animate: opened ? { x, opacity: 0.2 } : { x: "0%", opacity: 1 },
    transition: reduced ? { duration: 0 } : { delay: coverAtMount ? 0.9 : 0, duration: 1.8, ease: DRIFT },
  });

  return (
    <section ref={ref} aria-label={`${names.groomEn} & ${names.brideEn}`} className="relative h-dvh min-h-130 overflow-hidden" style={{ background: OM.mist }}>
      <motion.div aria-hidden className="absolute inset-0" style={reduced ? undefined : { y: drift }}>
        <motion.img
          src={ART.conservatory[1080]}
          srcSet={conservatorySrcSet}
          sizes="(min-width: 480px) 480px, 100vw"
          alt=""
          fetchPriority="high"
          className="size-full origin-[50%_56%] object-cover object-[50%_60%]"
          initial={false}
          animate={{ scale: opened ? 1.09 : 1 }}
          transition={reduced ? { duration: 0 } : { delay: coverAtMount ? 0.8 : 0, duration: 2.6, ease: DRIFT }}
        />
      </motion.div>

      {/* Morning mist across the walk: it parts to both sides as the gate opens, and a little stays. */}
      <motion.div aria-hidden {...part("-34%")} className="pointer-events-none absolute inset-0">
        <span className="om-mist top-[30%] left-[-45%] h-[46%] w-[150%]" />
        <span className="om-mist top-[56%] left-[-60%] h-[50%] w-[170%]" style={{ "--dur": "41s", "--delay": "-12s" } as React.CSSProperties} />
      </motion.div>
      <motion.div aria-hidden {...part("34%")} className="pointer-events-none absolute inset-0">
        <span className="om-mist top-[40%] left-[-10%] h-[48%] w-[160%]" style={{ "--dur": "37s", "--delay": "-20s" } as React.CSSProperties} />
        <span className="om-mist top-[8%] left-[-30%] h-[40%] w-[150%]" style={{ "--dur": "45s", "--delay": "-7s" } as React.CSSProperties} />
      </motion.div>

      {/* Mist lying on the floor of the walk, which the names stand on; it runs on into the next page. */}
      <motion.span
        aria-hidden
        className="absolute inset-x-0 bottom-0 h-[52%]"
        style={{ background: `linear-gradient(0deg, ${OM.orchid} 14%, rgba(248,247,242,0.95) 44%, rgba(248,247,242,0.55) 74%, transparent)` }}
        {...appear(0.1, 0)}
      />

      <div className="relative flex h-full flex-col items-center px-7 pt-[max(68px,8dvh)] pb-[calc(92px+env(safe-area-inset-bottom))] text-center">
        <motion.div {...appear(0, 30)} className="relative w-[max(118px,min(70cqw,300px,calc((100dvh-338px)*0.653)))]">
          <GlassArch>
            {hasPhoto ? (
              <OmPhotoButton index={0} inset className="relative size-full">
                <img src={photo} alt={alt} onError={() => setFailed(true)} className="size-full object-cover object-[50%_28%]" />
              </OmPhotoButton>
            ) : (
              <ArchFlowers />
            )}
          </GlassArch>
          {/* Orchids climbing the arch's left shoulder, clear of the picture's middle. */}
          <img
            src={ART.cascadeMid}
            alt=""
            aria-hidden
            className="om-nod pointer-events-none absolute top-[-6%] left-[-43%] w-[58%] max-w-none drop-shadow-[0_10px_12px_rgba(28,53,43,0.3)]"
            style={{ "--at": "8% 14%", "--dur": "12s" } as React.CSSProperties}
          />
        </motion.div>

        <div className="mt-auto flex w-full flex-col items-center" style={{ color: OM.ink }}>
          <motion.p {...appear(0.3, 12)}>
            <span lang="km" className="block font-moul text-[13px] leading-[1.9]" style={{ color: OM.botanical }}>{t.headingKm}</span>
            <span lang="en" className="block font-serif text-[16px] italic" style={{ color: OM.botanical }}>{t.headingEn}</span>
          </motion.p>
          <motion.h1 {...appear(0.42, 14)} className="flex w-full flex-col items-center">
            <span lang="km" className="font-moul text-[clamp(21px,7cqw,30px)] leading-[1.8] wrap-anywhere">
              {names.groomKm} <span className="font-khmer text-[0.7em]" style={{ color: OM.champagneInk }}>&amp;</span> {names.brideKm}
            </span>
            <span lang="en" className="font-serif leading-[1.12] wrap-anywhere" style={{ fontSize: fitWords("clamp(34px, 11.4cqw, 52px)", `${names.groomEn} ${names.brideEn}`) }}>
              {names.groomEn} <span className="italic" style={{ color: OM.champagneInk }}>&amp;</span> {names.brideEn}
            </span>
          </motion.h1>
          {date && (
            <motion.p {...appear(0.55, 10)} className="mt-1.5 flex flex-col items-center text-[14.5px]">
              <Hairline className="mb-2 w-24" />
              <span lang="km" className="leading-[1.8]">{formatKhmerDate(date)}</span>
              <span lang="en">{formatEnglishDate(date)}</span>
            </motion.p>
          )}
        </div>
      </div>
      <OmPetals count={3} />
    </section>
  );
}
