"use client";

/* eslint-disable @next/next/no-img-element -- static flower cut-outs */

import { useMotionValue } from "motion/react";
import { Stagger, StaggerItem } from "@/components/motion/Motion";
import { ButtonLink } from "@/components/ui/Button";
import { Header } from "@/components/ui/Header";
import { cn } from "@/lib/cn";
import { useContent, useLanguage } from "@/lib/i18n";
import { landingContent } from "@/modules/landing/content";
import { LostEnvelope } from "./LostEnvelope";

/** Champei and loose petals drifting down behind the page (the guest notice's `notice-falling`). Fixed values, so server and browser agree. */
const FALLING_ART = ["/guest/champei.webp", "/guest/champei-petal-1.webp", "/guest/champei-petal-2.webp", "/guest/champei-petal-3.webp"];
const FALLING = Array.from({ length: 9 }, (_, i) => ({
  src: FALLING_ART[i % 4],
  left: `${(i * 41 + 7) % 96}%`,
  width: i % 4 === 0 ? 30 + (i % 3) * 6 : 14 + (i % 3) * 4,
  duration: `${17 + (i % 5) * 2.5}s`,
  delay: `${-((i * 7) % 12) * 2.1}s`,
  drift: `${(i % 2 ? 1 : -1) * (40 + (i % 4) * 22)}px`,
  turn: `${(i % 2 ? 1 : -1) * (160 + i * 18)}deg`,
}));

/**
 * 404 for any unknown URL. Guest links have their own page in modules/guest.
 * Laid out like the landing hero: the message on the left and the envelope on
 * the right from `lg`; on phones the envelope comes first, then the message.
 */
export function NotFound() {
  const c = useContent(landingContent).notFound;
  const { lang } = useLanguage();
  // Mouse position on the page (-0.5 to 0.5), for the envelope's slight tilt.
  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);

  return (
    <>
      <Header />
      <main
        className="relative isolate flex grow items-center overflow-hidden"
        onPointerMove={(e) => {
          if (e.pointerType !== "mouse" || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
          tiltX.set(e.clientX / window.innerWidth - 0.5);
          tiltY.set(e.clientY / window.innerHeight - 0.5);
        }}
        onPointerLeave={() => {
          tiltX.set(0);
          tiltY.set(0);
        }}
      >
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 opacity-70">
          {FALLING.map((p, i) => (
            <img
              key={i} src={p.src} alt="" draggable={false} className="notice-falling absolute top-0 max-w-none"
              style={{ left: p.left, width: p.width, animationDuration: p.duration, animationDelay: p.delay, "--drift": p.drift, "--turn": p.turn } as React.CSSProperties}
            />
          ))}
        </div>

        <section className="mx-auto flex w-full max-w-[1100px] flex-col items-center gap-7 px-5 pt-6 pb-12 lg:flex-row lg:justify-between lg:gap-12 lg:px-6 lg:py-16">
          <div className="relative flex justify-center lg:order-2 lg:flex-[0_1_460px]">
            <LostEnvelope tiltX={tiltX} tiltY={tiltY} />
          </div>

          <Stagger
            onMount
            stagger={0.1}
            delay={0.35}
            className="relative flex max-w-[460px] flex-col items-center text-center lg:max-w-[500px] lg:flex-[1_1_480px] lg:items-start lg:text-left"
          >
            <StaggerItem as="p" className="mb-1 text-sm leading-[1.7] font-semibold tracking-[0.04em] text-gold-ink">
              {c.kicker}
            </StaggerItem>
            <StaggerItem
              as="h1"
              variant="blurUp"
              className={cn(
                "mb-3 font-normal text-balance text-maroon",
                lang === "km"
                  ? "font-moul text-[24px] leading-[1.75] lg:text-[34px] lg:leading-[1.65]"
                  : "font-serif text-[30px] leading-[1.2] font-bold tracking-[-0.01em] lg:text-[48px] lg:leading-[1.15]",
              )}
            >
              {c.title}
            </StaggerItem>
            <StaggerItem as="p" className="mb-6 text-[15px] text-pretty text-ink-soft lg:mb-8 lg:text-lg">
              {c.body}
            </StaggerItem>
            <StaggerItem className="flex w-full flex-col gap-2.5 sm:w-auto sm:flex-row lg:gap-3">
              <ButtonLink href="/" fullWidth className="sm:w-auto lg:min-h-[50px] lg:px-6">{c.home}</ButtonLink>
              <ButtonLink href="/app" variant="secondary" fullWidth className="sm:w-auto lg:min-h-[50px] lg:px-6">{c.app}</ButtonLink>
            </StaggerItem>
            <StaggerItem as="p" className="mt-5 max-w-[400px] text-[13px] text-pretty text-muted lg:mt-6 lg:text-sm">
              {c.hint}
            </StaggerItem>
          </Stagger>
        </section>
      </main>
    </>
  );
}
