"use client";

import { MockQr } from "@/components/invitation/MockQr";
import { ButtonLink } from "@/components/ui/Button";
import { CheckIcon } from "@/components/ui/Icons";
import { cn } from "@/lib/cn";
import { useContent } from "@/lib/i18n";
import { templates } from "@/lib/mock-data";
import { OpeningThumb } from "@/modules/designs/shared/OpeningThumb";
import { landingContent } from "@/modules/landing/content";
import { SAMPLE_INVITE } from "@/modules/landing/lib/links";
import { LandingHeading } from "./LandingHeading";

/** One picture per guest feature, in the order of `guests.features`: opening, reply, map, gift. */
const SCENES = [OpeningScene, ReplyScene, MapScene, GiftScene];

export function ForGuests() {
  const c = useContent(landingContent).guests;
  return (
    <section data-guide="guests" className="glass-light py-16 text-body lg:py-[130px]">
      <div className="mx-auto max-w-[1240px] px-5">
        <div data-reveal="" className="mb-9 flex flex-col items-start gap-6 lg:mb-14 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
          <div className="max-w-[700px]">
            <LandingHeading className="text-heading">{c.title}</LandingHeading>
            <p className="mt-4 max-w-[600px] leading-[1.75] text-ink-soft lg:text-lg">{c.sub}</p>
          </div>
          <ButtonLink href={SAMPLE_INVITE} variant="gold" className="min-h-[54px] shrink-0 px-7 text-center">{c.openSample}</ButtonLink>
        </div>
        <ul className="glass-pane glass-pane-flat grid gap-y-10 rounded-[28px] px-5 py-7 sm:grid-cols-2 sm:gap-x-10 lg:grid-cols-4 lg:gap-x-0 lg:px-9 lg:py-10">
          {c.features.map((f, i) => {
            const Scene = SCENES[i];
            return (
              <li key={f.title} data-reveal="" style={{ "--in-delay": `${i * 0.1}s` } as React.CSSProperties} className="lg:border-l lg:border-gold/40 lg:night:border-gold-light/25 lg:px-7 lg:first:border-l-0 lg:first:pl-0 lg:last:pr-0">
                <div aria-hidden className="h-[232px]"><Scene /></div>
                <h3 className="mt-6 text-lg leading-[1.7] font-semibold text-heading lg:text-xl">{f.title}</h3>
                <p className="mt-1 text-[15px] leading-[1.7] text-ink-soft">{f.sub}</p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

function OpeningScene() {
  return (
    <div className="flex h-full justify-center gap-2.5 overflow-hidden">
      {["sapphire", "emerald"].flatMap((id) => templates.find((tpl) => tpl.id === id) ?? []).map((tpl, i) => (
        <div key={tpl.id} className={cn("w-[132px]", i === 1 && "pt-6")}>
          <OpeningThumb template={tpl} size="lg" sizes="132px" className="aspect-[13/24]" />
        </div>
      ))}
    </div>
  );
}

function ReplyScene() {
  const { reply } = useContent(landingContent).guests;
  const { stats } = useContent(landingContent).how;
  const pane = "rounded-card border border-line-strong bg-raised night:border-white/30 night:bg-footer/12";
  return (
    <div className="flex h-full flex-col justify-center gap-2.5 leading-[1.7]">
      <p className="font-semibold">{reply.ask}</p>
      <p className="reveal-pop flex gap-2 rounded-card bg-gold px-3.5 py-2 font-semibold text-charcoal">
        <CheckIcon size={18} className="mt-1 shrink-0" />
        {stats.attending}
      </p>
      <p className={cn(pane, "px-3.5 py-2")}>{stats.notAttending}</p>
      <p className="flex items-center justify-between">
        <span className={cn(pane, "flex size-10 items-center justify-center")}>−</span>
        <span className="font-semibold">{reply.people}</span>
        <span className={cn(pane, "flex size-10 items-center justify-center")}>+</span>
      </p>
    </div>
  );
}

function MapScene() {
  const { reply } = useContent(landingContent).guests;
  return (
    <div className="relative h-full overflow-hidden rounded-card bg-sand night:bg-footer/8">
      <svg viewBox="0 0 260 220" preserveAspectRatio="xMidYMid slice" fill="none" className="absolute inset-0 size-full">
        <path d="M-10 52L270 26M-10 128L270 104M-10 206L270 182M48 0L74 220M128 0L150 220M214 0L232 220" className="stroke-raised night:stroke-white/35" strokeWidth="7" />
        <path d="M60 122L139 116L133 72" className="stroke-gold-deep night:stroke-gold-light" strokeWidth="4" strokeDasharray="1 9" strokeLinecap="round" />
        <circle cx="60" cy="122" r="7" className="fill-maroon night:fill-footer" />
        <g className="reveal-drop">
        <path d="M133 74c15-19 22-29 22-41a22 22 0 0 0-44 0c0 12 7 22 22 41z" className="fill-gold night:fill-gold-light" />
        <circle cx="133" cy="33" r="8" className="fill-raised night:fill-wine" />
        </g>
      </svg>
      <p className="absolute inset-x-3 bottom-3 rounded-card bg-maroon px-3 py-2 text-center text-[15px] leading-[1.7] font-semibold text-footer night:bg-footer/90 night:text-wine">
        {reply.openMaps}
      </p>
    </div>
  );
}

function GiftScene() {
  const { reply } = useContent(landingContent).guests;
  return (
    <div className="flex h-full flex-col items-center justify-center gap-2.5">
      <div className="reveal-pop light-surface rounded-card bg-white p-3.5 shadow-card"><MockQr className="w-[136px]" /></div>
      <p className="leading-[1.7] font-semibold">{reply.couple}</p>
    </div>
  );
}
