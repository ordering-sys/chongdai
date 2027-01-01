"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useSpring, useTransform, type MotionValue } from "motion/react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { ButtonLink } from "@/components/ui/Button";
import { useContent, useLanguage } from "@/lib/i18n";
import { formatNumber } from "@/lib/khmer";
import { landingContent } from "@/modules/landing/content";
import { useStartHref } from "@/modules/landing/hooks/useStartHref";
import { LandingHeading } from "./LandingHeading";

/** An arched photo beside the four steps, numbered along a gold thread, each with how long it takes. */
export function HowItWorks() {
  const c = useContent(landingContent).how;
  const { lang } = useLanguage();
  const start = useStartHref();
  const list = useRef<HTMLOListElement>(null);
  // Runs from 0 to 1 while the steps climb from the lower part of the screen to its middle.
  const { scrollYProgress } = useScroll({ target: list, offset: ["start 0.8", "end 0.6"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 28, restDelta: 0.001 });
  return (
    <section id="how" data-guide="how" className="mx-auto max-w-[1240px] scroll-mt-6 lg:scroll-mt-0 px-5 py-20 lg:py-[130px]">
      <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:gap-16 xl:gap-24">
        {/* The gold line runs around the photo, not over it, so it never crosses a face. */}
        <div data-reveal="" className="[--in-rise:32px] mx-auto w-full max-w-[350px] rounded-t-[175px] rounded-b-[32px] border border-gold/55 p-2.5 lg:max-w-[540px] lg:rounded-t-[270px] lg:p-3">
          <div className="relative aspect-[9/10] overflow-hidden rounded-t-[165px] rounded-b-[22px] lg:rounded-t-[258px]">
            <Image src="/sample/couple-1.webp" alt="" fill sizes="(min-width: 1024px) 680px, 460px" className="reveal-zoom object-cover object-[52%_50%]" />
          </div>
        </div>
        <div>
          <div data-reveal="">
            <LandingHeading className="text-heading">{c.title}</LandingHeading>
            <p className="mt-3 max-w-[560px] leading-[1.75] text-ink-soft lg:text-lg">{c.sub}</p>
          </div>
          <ol ref={list} className="mt-8 lg:mt-10">
            {c.steps.map((s, i) => (
              <li key={s.title} className="group relative flex gap-4 pb-7 last:pb-0 lg:gap-6 lg:pb-8">
                <StepMark index={i} count={c.steps.length} progress={progress}>{formatNumber(i + 1, lang)}</StepMark>
                <div data-reveal="" className="min-w-0 flex-1 pt-1.5">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-5">
                    <h3 className="text-lg leading-[1.7] font-semibold text-heading lg:text-xl">{s.title}</h3>
                    <p className="shrink-0 text-[15px] leading-[1.7] font-medium text-gold-deep">{s.time}</p>
                  </div>
                  <p className="mt-0.5 max-w-[440px] text-[15px] leading-[1.75] text-ink-soft lg:text-base">{s.sub}</p>
                </div>
              </li>
            ))}
          </ol>
          <ButtonLink href={start} className="mt-9 min-h-[54px] px-8 max-sm:w-full lg:mt-10">{c.start}</ButtonLink>
        </div>
      </div>
    </section>
  );
}

/** A step's number and the thread down to the next one. The thread draws itself with the scroll, and each number lights up as it arrives. */
function StepMark({ index, count, progress, children }: { index: number; count: number; progress: MotionValue<number>; children: React.ReactNode }) {
  const reduce = useReducedMotion();
  const gaps = count - 1;
  const at = index / gaps;
  const drawn = useTransform(progress, [at, (index + 1) / gaps], [0, 1]);
  const lit = useTransform(progress, [at - 0.06, at], [0, 1]);
  return (
    <>
      <span aria-hidden className="absolute top-[52px] bottom-1 left-[21.5px] w-px bg-line-strong group-last:hidden lg:top-14 lg:left-[23.5px]">
        <motion.span style={{ scaleY: reduce ? 1 : drawn }} className="absolute inset-y-0 -left-px w-[3px] origin-top rounded-full bg-gold" />
      </span>
      <span aria-hidden className="relative flex size-11 shrink-0 items-center justify-center rounded-full border border-line-strong text-lg leading-[1.7] font-semibold text-heading lg:size-12 lg:text-xl">
        <motion.span style={{ opacity: reduce ? 1 : lit }} className="absolute -inset-px rounded-full border border-gold bg-gold-soft" />
        <span className="relative">{children}</span>
      </span>
    </>
  );
}
