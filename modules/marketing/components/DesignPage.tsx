"use client";

import Link from "next/link";
import { useState } from "react";
import { Button, ButtonLink } from "@/components/ui/Button";
import { CheckIcon } from "@/components/ui/Icons";
import { cn } from "@/lib/cn";
import { eventType, type EventType } from "@/lib/event-types";
import { useContent, useLanguage } from "@/lib/i18n";
import type { Template } from "@/lib/mock-data";
import { OpeningThumb } from "@/modules/designs/shared/OpeningThumb";
import { LandingHeading } from "@/modules/landing/components/LandingHeading";
import { TemplatePreview } from "@/modules/landing/components/TemplatePreview";
import { landingContent } from "@/modules/landing/content";
import { marketingContent } from "@/modules/marketing/content";
import { designCopy } from "@/modules/marketing/design-copy";
import type { Design } from "@/modules/marketing/lib/designs";
import { designPath, localPath, PAGE_PATHS } from "@/modules/marketing/lib/paths";
import { usePlanPrices } from "@/modules/plans/PlanPricesProvider";
import { DesignGrid, TextLink, WRAP } from "./parts";
import { SitePage } from "./SitePage";

/** One design: its opening in the arched door, what guests see, what its plan includes, and other designs. */
export function DesignPage({ design, similar }: { design: Design; similar: Design[] }) {
  const all = useContent(marketingContent);
  const c = all.design;
  const landing = useContent(landingContent);
  const { lang, t } = useLanguage();
  const { priceOf } = usePlanPrices();
  const events = Object.keys(design.byEvent) as EventType[];
  const [event, setEvent] = useState<EventType>(design.template.eventType);
  const [preview, setPreview] = useState<Template | null>(null);
  const template = design.byEvent[event] ?? design.template;
  const name = lang === "km" ? template.nameKm : template.nameEn;
  const otherLang = lang === "km" ? "en" : "km";
  const price = priceOf(template.tier, lang);
  const compare = landing.pricing.compare;
  // What this design's plan has; a row without text is a Premium feature.
  const rows = compare.rows.filter((r) => template.tier === "premium" || r.basic);

  return (
    <>
      <SitePage path={designPath(design.slug)}>
        <section className={cn(WRAP, "pt-3 pb-16 lg:pb-24")}>
          <nav aria-label={c.breadcrumb} className="flex flex-wrap items-center gap-x-2.5 text-sm text-muted">
            <TextLink href={localPath(lang, PAGE_PATHS.templates)} className="font-medium">{landing.nav.templates}</TextLink>
            <span aria-hidden>/</span>
            <span aria-current="page">{name}</span>
          </nav>
          <div className="mt-4 flex flex-col gap-x-20 gap-y-10 lg:flex-row lg:items-center">
            <div className="relative mx-auto w-full max-w-[420px] shrink-0 rounded-t-[210px] rounded-b-3xl bg-hero-door px-16 pt-24 pb-14 lg:mx-0 lg:w-[460px] lg:max-w-none lg:rounded-t-[230px] lg:px-[90px]">
              <span aria-hidden className="door-line" />
              <OpeningThumb template={template} size="md" sizes="290px" className="aspect-[13/24]" />
            </div>
            <div className="max-w-[560px]">
              <LandingHeading as="h1" size="hero" className="text-heading">
                {c.titleFor[events.length > 1 ? "both" : event].replace("{name}", name)}
              </LandingHeading>
              <p lang={otherLang} className="mt-2 text-lg font-semibold text-gold-deep">{lang === "km" ? template.nameEn : template.nameKm}</p>
              <p className="mt-3 text-[17px] leading-[1.75] text-ink-soft">{designCopy[design.template.id]?.[lang]}</p>
              {events.length > 1 && (
                <div role="group" aria-label={c.occasion} className="mt-6 flex flex-wrap gap-2.5">
                  {events.map((e) => (
                    <button
                      key={e}
                      type="button"
                      aria-pressed={e === event}
                      onClick={() => setEvent(e)}
                      className={cn(
                        "min-h-11 cursor-pointer rounded-card border-[1.5px] px-5 text-sm leading-[1.6] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold",
                        e === event ? "border-heading bg-heading text-page" : "border-line-strong text-heading hover:bg-sand-light",
                      )}
                    >
                      {eventType(e)[lang]}
                    </button>
                  ))}
                </div>
              )}
              <p className="mt-7 text-2xl leading-[1.5] font-semibold text-heading">
                {price.usd} <span className="text-base font-medium text-muted">{price.riel} · {t.tier[template.tier]}</span>
              </p>
              <p className="text-sm text-muted">{c.paidOnce}</p>
              <div className="mt-5 flex flex-wrap gap-3">
                <ButtonLink href={`/app/new?template=${template.id}`} className="leading-[1.7]">{landing.templates.use}</ButtonLink>
                <Button variant="outline" onClick={() => setPreview(template)} className="leading-[1.7]">{c.preview}</Button>
              </div>
              <p className="mt-4 text-sm leading-[1.7] text-muted">{c.free}</p>
            </div>
          </div>
        </section>

        <section className="bg-hero">
          <div className={cn(WRAP, "grid gap-x-20 gap-y-12 py-16 lg:grid-cols-2 lg:py-20")}>
            <div>
              <LandingHeading className="text-heading">{c.sees}</LandingHeading>
              <ol className="mt-6 flex flex-col gap-5">
                {c.steps.map((s) => (
                  <li key={s.title}>
                    <h3 className="text-[17px] leading-[1.7] font-semibold">{s.title}</h3>
                    <p className="mt-0.5 leading-[1.75] text-ink-soft">{s.body}</p>
                  </li>
                ))}
              </ol>
            </div>
            <div>
              <LandingHeading className="text-heading">{c.included}</LandingHeading>
              <dl className="mt-4">
                {rows.map((r) => (
                  <div key={r.label} className="flex items-center justify-between gap-5 border-b border-line-strong py-3 leading-[1.7]">
                    <dt>{r.label}</dt>
                    <dd className="text-right font-semibold">
                      {r[template.tier] ?? <CheckIcon size={18} role="img" aria-label={compare.yes} aria-hidden={false} className="text-jade" />}
                    </dd>
                  </div>
                ))}
              </dl>
              <p className="mt-4 text-sm leading-[1.8] text-ink-soft">{landing.pricing.shared.join(" · ")}</p>
            </div>
          </div>
        </section>

        <section className={cn(WRAP, "py-16 lg:py-24")}>
          <div className="mb-7 flex flex-wrap items-baseline justify-between gap-x-6">
            <LandingHeading className="text-heading">{c.similar}</LandingHeading>
            <Link href={localPath(lang, PAGE_PATHS.templates)} className="flex min-h-11 items-center font-semibold text-heading underline underline-offset-4 hover:text-gold-deep">{all.seeAll}</Link>
          </div>
          <DesignGrid designs={similar} />
        </section>
      </SitePage>
      <TemplatePreview template={preview} onClose={() => setPreview(null)} />
    </>
  );
}
