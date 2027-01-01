"use client";

import Image from "next/image";
import { ButtonLink } from "@/components/ui/Button";
import { MessengerIcon, TelegramIcon } from "@/components/ui/Icons";
import { cn } from "@/lib/cn";
import { useContent } from "@/lib/i18n";
import { templates } from "@/lib/mock-data";
import { OpeningThumb } from "@/modules/designs/shared/OpeningThumb";
import { landingContent } from "@/modules/landing/content";
import { useStartHref } from "@/modules/landing/hooks/useStartHref";
import { SAMPLE_INVITE } from "@/modules/landing/lib/links";
import { LandingHeading } from "./LandingHeading";
import { LinkedRings } from "./LinkedRings";

/** The pitch beside an arched green door with three invitations standing in front of it. */
export function Hero() {
  const start = useStartHref();
  const { hero: c, create } = useContent(landingContent);

  return (
    <section className="-mt-[92px] glass-light relative isolate overflow-x-clip px-5 pt-[132px] pb-28 lg:pt-[140px] lg:pb-36">
      <div className="mx-auto grid max-w-[1240px] items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.08fr)] lg:gap-10 xl:gap-16">
        <div className="flex flex-col items-center text-center lg:items-start lg:text-start">
          <p className="hero-in mb-4 max-w-[420px] text-[15px] leading-[1.7] font-semibold text-balance text-gold-deep lg:text-base">{c.badge}</p>
          <LandingHeading as="h1" size="hero" className="hero-in text-heading [--in-rise:18px] [--in-time:0.6s]">{c.title}</LandingHeading>
          <p className="hero-in mt-5 [--in-delay:0.09s] [--in-rise:10px] max-w-[520px] leading-[1.75] text-pretty text-ink-soft lg:text-lg">{c.sub}</p>
          <div className="hero-in mt-8 [--in-delay:0.15s] [--in-rise:8px] flex flex-wrap justify-center gap-3 lg:justify-start">
            <ButtonLink data-guide="create" href={start} variant="gold" className="min-h-[52px] px-6 text-center">{create}</ButtonLink>
            <ButtonLink href={SAMPLE_INVITE} variant="outline" className="min-h-[52px] px-6 text-center">{c.sample}</ButtonLink>
          </div>
        </div>
        <Doorway />
      </div>
    </section>
  );
}

/** Sized in percentages, so phones and desktops share one composition. No invitation covers another. */
function Doorway() {
  return (
    <div className="relative mx-auto flex w-full max-w-[640px] items-end justify-between pt-[21%] pb-[5%]">
      <LinkedRings withHero className="top-[4%] w-[118%]" />
      <div
        className="hero-in [--in-delay:0.06s] [--in-rise:12px] [--in-time:0.6s] absolute inset-y-0 left-1/2 -ml-[27%] flex w-[54%] justify-center rounded-[50%_50%_24px_24px/27%_27%_24px_24px] bg-hero-door pt-[8%] shadow-[0_30px_60px_-24px_rgba(4,14,7,0.55)]"
      >
        <span aria-hidden className="door-line" />
        <LogoMark />
      </div>
      <Opening id="emerald" className="[--float-delay:1.6s] w-[27.5%] [--in-delay:0.32s] [--in-rise:16px]" />
      <Opening id="orchid" className="[--float-delay:1.1s] w-[40%] [--in-delay:0.22s] [--in-rise:24px] [--in-time:0.6s]" />
      <Opening id="parisian" className="[--float-delay:2.1s] w-[27.5%] [--in-delay:0.32s] [--in-rise:16px]" />
    </div>
  );
}

function Opening({ id, className }: { id: string; className: string }) {
  const template = templates.find((tpl) => tpl.id === id);
  if (!template) return null;
  return (
    <div className={cn("hero-in relative shrink-0", className)}>
      <OpeningThumb template={template} size="lg" sizes="(min-width: 640px) 256px, 40vw" className="hero-float aspect-[13/24] shadow-lift" />
    </div>
  );
}

/** The logo's tied envelope, at the top of the door. */
function LogoMark() {
  // eslint-disable-next-line @next/next/no-img-element -- small decorative SVG
  return <img src="/brand/mark-gold.svg" alt="" width={64} height={64} className="-mt-[5%] h-fit w-[26%]" />;
}

/** Each app with its own logo: our drawn brand marks, or the company's app icon in `public/brand/apps/`. */
const APPS = [
  { name: "Telegram", Icon: TelegramIcon },
  { name: "Messenger", Icon: MessengerIcon },
  { name: "ABA", src: "/brand/apps/aba.png" },
  { name: "ACLEDA", src: "/brand/apps/acleda.png" },
  { name: "Wing", src: "/brand/apps/wing.png" },
  { name: "Google Maps", src: "/brand/apps/google-maps.png" },
];

/** The apps guests open the link, pay and find the venue with, on a glass strip across the hero's edge. */
export function WorksWith() {
  const c = useContent(landingContent).worksWith;
  return (
    <section aria-label={c.title} className="relative z-10 mx-auto -mt-16 max-w-[1240px] px-5">
      <div className="glass-pane flex flex-col items-center gap-3 rounded-3xl px-5 py-6 text-center lg:py-7">
        <p className="text-[15px] leading-[1.7] text-muted">{c.title}</p>
        <ul lang="en" className="flex flex-wrap justify-center gap-x-6 gap-y-3 text-[17px] leading-[1.6] font-semibold text-heading lg:gap-x-10 lg:text-xl">
          {APPS.map(({ name, Icon, src }, i) => (
            <li key={name} data-reveal="" style={{ "--in-delay": `${i * 0.06}s` } as React.CSSProperties} className="flex items-center gap-2.5">
              {Icon && <Icon size={32} className="size-7 shrink-0 lg:size-8" />}
              {src && <Image src={src} alt="" width={32} height={32} className="size-7 shrink-0 rounded-[22%] lg:size-8" />}
              {name}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
