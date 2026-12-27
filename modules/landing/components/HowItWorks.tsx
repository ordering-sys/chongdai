"use client";

import Image from "next/image";
import { Reveal } from "@/components/motion/Motion";
import { ButtonLink } from "@/components/ui/Button";
import { useContent } from "@/lib/i18n";
import { landingContent } from "@/modules/landing/content";
import { useStartHref } from "@/modules/landing/hooks/useStartHref";
import { LandingHeading } from "./LandingHeading";

/** A tall photo beside the four steps, each on its own line with how long it takes. */
export function HowItWorks() {
  const c = useContent(landingContent).how;
  const start = useStartHref();
  return (
    <section id="how" className="mx-auto max-w-[1240px] scroll-mt-6 lg:scroll-mt-0 px-5 py-20 lg:py-[140px]">
      <Reveal className="grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
        <div className="relative h-[400px] overflow-hidden rounded-t-[175px] rounded-b-3xl max-lg:mx-auto max-lg:w-full max-lg:max-w-[350px] lg:h-[720px] lg:rounded-t-[280px]">
          <Image src="/sample/couple-1.webp" alt="" fill sizes="(min-width: 1024px) 550px, 90vw" className="object-cover object-[55%_30%]" />
        </div>
        <div className="flex flex-col items-start justify-center">
          <LandingHeading className="text-heading">{c.title}</LandingHeading>
          <p className="mt-4 leading-[1.75] text-ink-soft lg:text-lg">{c.sub}</p>
          <ol className="mt-6 mb-8 w-full lg:mt-8 lg:mb-10">
            {c.steps.map((s) => (
              <li key={s.title} className="flex items-baseline justify-between gap-5 border-t border-line-strong py-4 last:border-b lg:py-5">
                <h3 className="text-[17px] leading-[1.7] font-semibold text-heading lg:text-xl">{s.title}</h3>
                <p className="shrink-0 text-[15px] leading-[1.7] font-medium text-gold-deep lg:text-base">{s.time}</p>
              </li>
            ))}
          </ol>
          <ButtonLink href={start} className="min-h-[54px] px-8">{c.start}</ButtonLink>
        </div>
      </Reveal>
    </section>
  );
}
