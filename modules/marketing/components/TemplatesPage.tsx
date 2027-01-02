"use client";

import { useState } from "react";
import { cn } from "@/lib/cn";
import { EVENT_TYPE_IDS, eventType } from "@/lib/event-types";
import { useContent, useLanguage } from "@/lib/i18n";
import { LandingHeading } from "@/modules/landing/components/LandingHeading";
import { marketingContent } from "@/modules/marketing/content";
import type { Design } from "@/modules/marketing/lib/designs";
import { localPath, PAGE_PATHS } from "@/modules/marketing/lib/paths";
import { DesignGrid, TextLink, usePriceText, WRAP } from "./parts";
import { SitePage } from "./SitePage";

const FILTERS = ["all", ...EVENT_TYPE_IDS] as const;

export function TemplatesPage({ designs }: { designs: Design[] }) {
  const c = useContent(marketingContent).templates;
  const { lang } = useLanguage();
  const price = usePriceText();
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("all");
  const event = filter === "all" ? undefined : filter;

  return (
    <SitePage path={PAGE_PATHS.templates}>
      <section className={cn(WRAP, "flex flex-col gap-x-14 gap-y-4 pt-10 pb-7 lg:flex-row lg:items-end lg:justify-between lg:pt-16 lg:pb-9")}>
        <LandingHeading as="h1" size="hero" className="max-w-[720px] text-heading">{c.title}</LandingHeading>
        <p className="max-w-[420px] leading-[1.75] text-ink-soft">{c.lead}</p>
      </section>

      <section aria-label={c.title} className={cn(WRAP, "pb-16 lg:pb-24")}>
        <div role="group" aria-label={c.filterLabel} className="mb-7 flex flex-wrap gap-2.5">
          {FILTERS.filter((f) => f === "all" || designs.some((d) => d.byEvent[f])).map((f) => (
            <button
              key={f}
              type="button"
              aria-pressed={filter === f}
              onClick={() => setFilter(f)}
              className={cn(
                "min-h-11 cursor-pointer rounded-card border-[1.5px] px-5 text-sm leading-[1.6] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold",
                filter === f ? "border-heading bg-heading text-page" : "border-line-strong text-heading hover:bg-sand-light",
              )}
            >
              {f === "all" ? c.all : eventType(f)[lang]}
            </button>
          ))}
        </div>
        <DesignGrid designs={event ? designs.filter((d) => d.byEvent[event]) : designs} event={event} />
        <p className="mt-10 max-w-[720px] leading-[1.75] text-ink-soft">{price(c.price)}</p>
      </section>

      <section className="bg-hero">
        <div className={cn(WRAP, "flex flex-col gap-x-16 gap-y-8 py-16 lg:flex-row lg:py-20")}>
          <LandingHeading className="text-heading lg:w-[440px] lg:shrink-0">{c.choose}</LandingHeading>
          <div className="flex flex-col gap-6">
            {c.groups.map((g) => (
              <div key={g.title}>
                <h3 className="text-[17px] leading-[1.7] font-semibold">{g.title}</h3>
                <p className="mt-1 max-w-[620px] leading-[1.75] text-ink-soft">{g.body}</p>
              </div>
            ))}
            <p className="flex flex-wrap gap-x-7">
              <TextLink href={localPath(lang, PAGE_PATHS.engagement)}>{c.engagementLink}</TextLink>
              <TextLink href={localPath(lang, PAGE_PATHS.wording)}>{c.wordingLink}</TextLink>
            </p>
          </div>
        </div>
      </section>
    </SitePage>
  );
}
