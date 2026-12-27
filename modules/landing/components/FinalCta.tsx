"use client";

import { Reveal } from "@/components/motion/Motion";
import { ButtonLink } from "@/components/ui/Button";
import { useContent } from "@/lib/i18n";
import { landingContent } from "@/modules/landing/content";
import { useStartHref } from "@/modules/landing/hooks/useStartHref";
import { LandingHeading } from "./LandingHeading";

/** The hero's arched door again, drawn in gold on deep green. */
export function FinalCta() {
  const start = useStartHref();
  const c = useContent(landingContent);
  return (
    <section className="bg-band px-5 py-16 text-ivory lg:py-[110px]">
      <Reveal className="relative mx-auto bg-wine flex max-w-[720px] flex-col items-center rounded-t-[175px] rounded-b-3xl px-6 pt-28 pb-12 text-center md:rounded-t-[360px] md:px-20 md:pt-44 md:pb-20">
        <span aria-hidden className="door-line" />
        <LandingHeading size="closing">{c.cta.title}</LandingHeading>
        <p className="mt-4 mb-8 max-w-[480px] leading-[1.75] text-footer lg:text-lg">{c.cta.sub}</p>
        <ButtonLink href={start} variant="gold" className="relative min-h-[54px] px-8">{c.create}</ButtonLink>
      </Reveal>
    </section>
  );
}
