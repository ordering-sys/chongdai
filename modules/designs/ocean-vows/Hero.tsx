"use client";
/* eslint-disable @next/next/no-img-element -- host photos (Supabase signed URLs) and static art */

import { useContext, useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { eventType, type EventType } from "@/lib/event-types";
import { formatEnglishDate, formatKhmerDate } from "@/lib/khmer";
import { DoorsOpenContext } from "@/modules/guest/components/reveal";
import { ARCH_CLIP, ARCH_OPENING, PearlArch, Scallop } from "./art";
import { going, spend, wind } from "./film";
import { OvPhotoButton } from "./Gallery";
import { OceanScene } from "./Ocean";
import { ART, OV, TIDE, fitWords } from "./palette";

type Names = { groomKm: string; brideKm: string; groomEn: string; brideEn: string };

/**
 * Chapter 2, Our Moment: the shore the cover showed, with the couple standing in the pearl arch over
 * the water and their names on the sand. When the cover dissolves the guest is already looking at
 * this scene. Scrolling moves it in three depths, both ways: the horizon slowest, the arch with the
 * page, the silk at the edges a little faster. Back at the top after the whole journey, one light
 * crosses the pearls of the arch ("Pearl Glint", armed by ./Closing).
 */
export function OvHero({ names, date, type, photo, alt }: { names: Names; date: string; type: EventType; photo?: string; alt: string }) {
  const opened = useContext(DoorsOpenContext);
  const reduced = useReducedMotion();
  // Behind a real cover the scene waits for it to dissolve; in previews (no cover) it plays at once.
  const [coverAtMount] = useState(() => !opened);
  const wait = coverAtMount ? 2.2 : 0.15;
  const show = opened;
  const ref = useRef<HTMLElement>(null);
  const t = eventType(type);
  const [failed, setFailed] = useState(false);
  const hasPhoto = !!photo && !failed;

  useEffect(() => {
    const el = ref.current;
    if (!el || reduced) return;
    const sea = wind(el.querySelector(".ov-hero-sea"), [{ transform: "none" }, { transform: "translate3d(0, 18%, 0)" }]);
    const silk = wind(el.querySelector(".ov-hero-silk"), [{ transform: "none" }, { transform: "translate3d(0, -16%, 0)" }]);
    const arch = wind(el.querySelector(".ov-hero-arch"), [{ transform: "none" }, { transform: "scale(0.86)" }]);
    const blooms = [...el.querySelectorAll(".ov-hero-arch > img")].map((img, i) => wind(img, [{ transform: "none" }, { transform: i ? "rotate(-34deg)" : "rotate(30deg)" }]));
    const light = el.querySelector(".ov-arch-light > span");
    let glint: Animation | undefined;
    const stop = going(el, { from: 0, to: 0 }, {
      draw: (q) => {
        sea.to(q);
        silk.to(q);
        arch.to(q);
        for (const b of blooms) b.to(q);
        if (q < 0.05 && spend(el)) glint = light?.animate([{ transform: "translateX(-60%)", opacity: 1 }, { transform: "translateX(160%)", opacity: 1 }], { duration: 600, easing: "ease-in-out" });
      },
    });
    return () => { stop(); sea.end(); silk.end(); arch.end(); for (const b of blooms) b.end(); glint?.cancel(); };
  }, [reduced]);

  // Same props either way (reduced motion only learns its value after hydration); "reduce motion" just makes it instant.
  const rise = (delay: number, y = 22) => ({
    initial: { opacity: 0, y },
    animate: show ? { opacity: 1, y: 0 } : undefined,
    transition: reduced ? { duration: 0 } : { delay: wait + delay, duration: 0.9, ease: TIDE },
  });

  return (
    <section ref={ref} aria-label={`${names.groomEn} & ${names.brideEn}`} className="relative h-dvh min-h-[600px] overflow-hidden">
      <div className="ov-hero-sea absolute inset-0">
        <motion.div
          className="absolute inset-0"
          initial={reduced || !coverAtMount ? false : { scale: 1.06 }}
          animate={show ? { scale: 1 } : undefined}
          transition={{ delay: 2.0, duration: 4, ease: TIDE }}
        >
          <OceanScene eager />
        </motion.div>
      </div>
      <span aria-hidden className="absolute inset-x-0 top-0 h-[30%] bg-linear-to-b from-[#FCFBF7]/45 to-transparent" />
      <span aria-hidden className="absolute inset-x-0 bottom-0 h-[46%] bg-linear-to-t from-[#F3EADC] via-[#F7F2E9]/85 to-transparent" />

      <div className="relative flex h-full flex-col items-center px-6 pt-[max(8vh,60px)] pb-6 text-center">
        {/* The pearl arch, the couple inside it, hibiscus tucked at its foot (never over their faces). */}
        <motion.div {...rise(0, 40)} className="relative w-[min(66vw,264px,36vh)]">
          <div className="ov-hero-arch relative origin-bottom">
          <span aria-hidden className="absolute inset-x-[8%] bottom-[2%] h-[9%] rounded-[50%] bg-[#123F4B]/25 blur-md" />
          <div className="relative aspect-[5/7]">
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
            <PearlArch className="absolute inset-0 size-full" />
            <span aria-hidden className="ov-arch-light"><span /></span>
          </div>
          <img src={ART.hibiscusSmall} alt="" aria-hidden className="pointer-events-none absolute -bottom-[9%] -left-[21%] w-[50%] -rotate-12 drop-shadow-[0_9px_9px_rgba(18,63,75,0.32)]" />
          <img src={ART.hibiscusSide} alt="" aria-hidden className="pointer-events-none absolute -right-[13%] -bottom-[7%] w-[31%] rotate-[14deg] drop-shadow-[0_7px_7px_rgba(18,63,75,0.3)]" />
          </div>
        </motion.div>

        <div className="mt-auto flex w-full flex-col items-center" style={{ color: OV.deep }}>
          <motion.p {...rise(0.45, 14)} className="flex flex-col items-center">
            <span lang="km" className="font-moul text-[13px] leading-[1.9]" style={{ color: OV.lagoonInk }}>{t.headingKm}</span>
            <span lang="en" className="font-serif text-[17px] italic" style={{ color: OV.lagoonInk }}>{t.headingEn}</span>
          </motion.p>
          <motion.h1 {...rise(0.6, 16)} className="mt-1 flex w-full flex-col items-center">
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
              <span lang="en" className="text-[15px]">{formatEnglishDate(date)}</span>
            </motion.p>
          )}
          {/* Room for the tab bar, so the date is never behind it. */}
          <span aria-hidden className="h-[calc(74px+env(safe-area-inset-bottom))]" />
        </div>
      </div>
      <span aria-hidden className="ov-hero-silk pointer-events-none absolute inset-0">
        <img src={ART.silk} alt="" className="absolute -top-[4%] left-0 h-[128%] w-auto max-w-none -translate-x-[72%] opacity-90" />
        <img src={ART.silk} alt="" className="absolute -top-[4%] right-0 h-[128%] w-auto max-w-none translate-x-[72%] -scale-x-100 opacity-90" />
      </span>
    </section>
  );
}
