"use client";

import { ButtonLink } from "@/components/ui/Button";
import { useContent } from "@/lib/i18n";
import { landingContent } from "@/modules/landing/content";
import { useStartHref } from "@/modules/landing/hooks/useStartHref";
import { LandingHeading } from "./LandingHeading";
import { LinkedRings } from "./LinkedRings";

/** The hero's arched door again, in frosted glass, with two linked wedding rings showing through it. */
export function FinalCta() {
  const start = useStartHref();
  const c = useContent(landingContent);
  return (
    <section className="glass-light relative isolate overflow-hidden px-5 pt-16 pb-12 text-body lg:pt-[110px] lg:pb-20">
      <LinkedRings className="top-1/2 w-[560px] -translate-y-[62%] md:w-[920px] md:-translate-y-1/2" />
      <div className="glass-pane relative mx-auto flex max-w-[720px] flex-col items-center rounded-t-[175px] rounded-b-3xl px-6 pt-28 pb-12 text-center md:rounded-t-[360px] md:px-20 md:pt-44 md:pb-20">
        <span aria-hidden className="door-line" />
        <div data-reveal="">
          <LandingHeading size="closing" className="text-heading">{c.cta.title}</LandingHeading>
        </div>
        <p data-reveal="" className="[--in-delay:0.1s] mt-4 mb-8 max-w-[480px] leading-[1.75] text-ink-soft lg:text-lg">{c.cta.sub}</p>
        <div data-reveal="" className="[--in-delay:0.2s]">
          <ButtonLink href={start} variant="gold" className="relative min-h-[54px] px-8">{c.create}</ButtonLink>
        </div>
      </div>
    </section>
  );
}
