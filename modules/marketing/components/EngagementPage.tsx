"use client";

import { ButtonLink } from "@/components/ui/Button";
import { cn } from "@/lib/cn";
import { eventType } from "@/lib/event-types";
import { useContent, useLanguage } from "@/lib/i18n";
import { OpeningThumb } from "@/modules/designs/shared/OpeningThumb";
import { LandingHeading } from "@/modules/landing/components/LandingHeading";
import { landingContent } from "@/modules/landing/content";
import { useStartHref } from "@/modules/landing/hooks/useStartHref";
import { inviteSentence, marketingContent } from "@/modules/marketing/content";
import type { Design } from "@/modules/marketing/lib/designs";
import { localPath, PAGE_PATHS } from "@/modules/marketing/lib/paths";
import { DesignGrid, OpenFaq, TextLink, WRAP } from "./parts";
import { SitePage } from "./SitePage";

const HERO = ["orchid", "kite", "scarlet"];

export function EngagementPage({ designs }: { designs: Design[] }) {
  const all = useContent(marketingContent);
  const c = all.engagement;
  const create = useContent(landingContent).create;
  const { lang } = useLanguage();
  const start = useStartHref();
  const leads = HERO.flatMap((id) => designs.find((d) => d.template.id === id) ?? []);
  const hero = [...leads, ...designs.filter((d) => !leads.includes(d))].slice(0, 3);
  const sentence = inviteSentence("engagement");

  return (
    <SitePage path={PAGE_PATHS.engagement}>
      <section className="mt-3 bg-band text-white">
        <div className={cn(WRAP, "flex flex-col gap-x-16 gap-y-10 py-14 lg:flex-row lg:items-center lg:py-20")}>
          <div className="lg:w-1/2">
            {lang === "en" && <p lang="km" className="mb-2 font-khmer-serif text-2xl leading-[1.8] font-bold text-gold-light">{eventType("engagement").headingKm}</p>}
            <LandingHeading as="h1" size="hero">{c.title}</LandingHeading>
            <p className="mt-5 max-w-[500px] text-[17px] leading-[1.75] text-white/85">{c.lead}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <ButtonLink href={start} variant="gold" className="leading-[1.7]">{create}</ButtonLink>
              <a href="#designs" className="flex min-h-12 items-center rounded-card border-[1.5px] border-white px-5 text-[15px] leading-[1.7] font-semibold text-white no-underline transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold">{c.see}</a>
            </div>
          </div>
          <div className="grid grow grid-cols-3 items-center gap-3 lg:gap-4">
            {hero.map((d, i) => (
              <OpeningThumb key={d.slug} template={d.byEvent.engagement ?? d.template} size="md" sizes="(min-width: 1024px) 180px, 30vw" className={cn("aspect-[13/24]", i === 1 && "mb-10 lg:mb-14")} />
            ))}
          </div>
        </div>
      </section>

      <section className={cn(WRAP, "flex flex-col gap-x-20 gap-y-6 py-16 lg:flex-row lg:py-24")}>
        <LandingHeading className="text-heading lg:w-[440px] lg:shrink-0">{c.what}</LandingHeading>
        <div className="min-w-0 grow">
          <p className="text-[17px] leading-[1.75] text-ink-soft">{c.whatLead}</p>
          <dl className="mt-4">
            {c.details.map((d) => (
              <div key={d.title} className="border-b border-line-strong py-3.5 leading-[1.75] last:border-0">
                <dt className="font-semibold">{d.title}</dt>
                <dd className="text-ink-soft">{d.body}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="bg-hero">
        <div className="mx-auto max-w-[860px] px-5 py-16 text-center lg:py-20">
          <LandingHeading className="text-heading">{c.sentence}</LandingHeading>
          <p lang="km" className="mt-6 text-lg leading-[2] text-heading lg:text-xl">{sentence.km}</p>
          <p lang="en" className="mt-4 leading-[1.75] text-ink-soft">{sentence.en}</p>
          <p className="mt-5 leading-[1.75]">{c.sentenceNote}</p>
          <TextLink href={localPath(lang, PAGE_PATHS.wording)}>{c.wordingLink}</TextLink>
        </div>
      </section>

      <section id="designs" className={cn(WRAP, "scroll-mt-24 border-b border-line py-16 lg:py-24")}>
        <div className="mb-7 flex flex-wrap items-baseline justify-between gap-x-6">
          <LandingHeading className="text-heading">{c.designs}</LandingHeading>
          <TextLink href={localPath(lang, PAGE_PATHS.templates)}>{all.seeAll}</TextLink>
        </div>
        <DesignGrid designs={designs} event="engagement" />
      </section>

      <OpenFaq title={c.faqTitle} items={c.faq} />
    </SitePage>
  );
}
