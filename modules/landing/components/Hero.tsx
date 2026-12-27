"use client";

import { Reveal } from "@/components/motion/Motion";
import { ButtonLink } from "@/components/ui/Button";
import { cn } from "@/lib/cn";
import { useContent } from "@/lib/i18n";
import { templates } from "@/lib/mock-data";
import { OpeningThumb } from "@/modules/designs/shared/OpeningThumb";
import { landingContent } from "@/modules/landing/content";
import { useStartHref } from "@/modules/landing/hooks/useStartHref";
import { SAMPLE_INVITE } from "@/modules/landing/lib/links";
import { LandingHeading } from "./LandingHeading";

/** The pitch beside an arched green door with three invitations standing in front of it. */
export function Hero() {
  const start = useStartHref();
  const { hero: c, create } = useContent(landingContent);

  return (
    <section className="-mt-[92px] overflow-x-clip bg-hero px-5 pt-[132px] pb-14 lg:pt-[140px] lg:pb-24">
      <div className="mx-auto grid max-w-[1240px] items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.08fr)] lg:gap-10 xl:gap-16">
        <Reveal onMount className="flex flex-col items-center text-center lg:items-start lg:text-start">
          <p className="mb-4 max-w-[420px] text-[15px] leading-[1.7] font-semibold text-balance text-gold-deep lg:text-base">{c.badge}</p>
          <LandingHeading as="h1" size="hero" className="text-heading">{c.title}</LandingHeading>
          <p className="mt-5 max-w-[520px] leading-[1.75] text-pretty text-ink-soft lg:text-lg">{c.sub}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3 lg:justify-start">
            <ButtonLink href={start} variant="gold" className="min-h-[52px] px-6 text-center">{create}</ButtonLink>
            <ButtonLink href={SAMPLE_INVITE} variant="outline" className="min-h-[52px] px-6 text-center">{c.sample}</ButtonLink>
          </div>
        </Reveal>
        <Doorway />
      </div>
    </section>
  );
}

/** Sized in percentages, so phones and desktops share one composition. No invitation covers another. */
function Doorway() {
  return (
    <div className="relative mx-auto flex w-full max-w-[640px] items-end justify-between pt-[21%] pb-[5%]">
      <Reveal
        onMount
        delay={0.1}
        className="absolute inset-y-0 left-1/2 -ml-[27%] flex w-[54%] justify-center rounded-[50%_50%_24px_24px/27%_27%_24px_24px] bg-hero-door pt-[8%] shadow-[0_30px_60px_-24px_rgba(4,14,7,0.55)]"
      >
        <span aria-hidden className="door-line" />
        <Rings />
      </Reveal>
      <Opening id="emerald" delay={0.35} className="w-[27.5%]" />
      <Opening id="orchid" delay={0.25} className="w-[40%]" />
      <Opening id="parisian" delay={0.35} className="w-[27.5%]" />
    </div>
  );
}

function Opening({ id, delay, className }: { id: string; delay: number; className: string }) {
  const template = templates.find((tpl) => tpl.id === id);
  if (!template) return null;
  return (
    <Reveal onMount delay={delay} className={cn("relative shrink-0", className)}>
      <OpeningThumb template={template} size="lg" sizes="(min-width: 640px) 256px, 40vw" className="aspect-[13/24] shadow-lift" />
    </Reveal>
  );
}

/** The two linked rings of the logo. */
function Rings() {
  return (
    <svg viewBox="20 30 80 72" fill="none" strokeWidth="5" aria-hidden className="h-fit w-[17%] stroke-gold-light">
      <circle cx="46" cy="76" r="22" />
      <circle cx="74" cy="76" r="22" />
      <path d="M60 52C48 33 30 36 34 48c4 9 16 9 26 4zM60 52c12-19 30-16 26-4-4 9-16 9-26 4z" className="fill-gold-light stroke-none" />
    </svg>
  );
}

/** The apps guests open the link, pay and find the venue with. Names only, no logos. */
export function WorksWith() {
  const c = useContent(landingContent).worksWith;
  return (
    <section aria-label={c.title} className="mx-auto max-w-[1240px] px-5 pt-12 lg:pt-16">
      <Reveal className="flex flex-col items-center gap-3 text-center">
        <p className="text-[15px] leading-[1.7] text-muted">{c.title}</p>
        <ul lang="en" className="flex flex-wrap justify-center gap-x-7 gap-y-2 text-lg leading-[1.6] font-semibold text-heading lg:gap-x-14 lg:text-[22px]">
          {["Telegram", "Messenger", "ABA", "ACLEDA", "Wing", "Google Maps"].map((name) => <li key={name}>{name}</li>)}
        </ul>
      </Reveal>
    </section>
  );
}
