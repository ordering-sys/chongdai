"use client";

import Link from "next/link";
import { cn } from "@/lib/cn";
import type { EventType } from "@/lib/event-types";
import { useLanguage } from "@/lib/i18n";
import type { Template } from "@/lib/mock-data";
import { OpeningThumb } from "@/modules/designs/shared/OpeningThumb";
import { LandingHeading } from "@/modules/landing/components/LandingHeading";
import type { Design } from "@/modules/marketing/lib/designs";
import { designPath, localPath } from "@/modules/marketing/lib/paths";
import { usePlanPrices } from "@/modules/plans/PlanPricesProvider";

export const WRAP = "mx-auto w-full max-w-[1240px] px-5";

/** Puts the live prices into a sentence with `{basic}` and `{premium}`. */
export function usePriceText() {
  const { lang } = useLanguage();
  const { priceOf } = usePlanPrices();
  return (text: string) => text.replace(/\{(basic|premium)\}/g, (_, tier: "basic" | "premium") => priceOf(tier, lang).both);
}

export function TextLink({ href, className, children }: { href: string; className?: string; children: React.ReactNode }) {
  return (
    <Link href={href} className={cn("inline-flex min-h-11 items-center font-semibold text-heading underline underline-offset-4 transition-colors hover:text-gold-deep", className)}>
      {children}
    </Link>
  );
}

/** Designs by their opening screen, each a link to its own page. `event` picks the picture for that occasion. */
export function DesignGrid({ designs, event }: { designs: Design[]; event?: EventType }) {
  const { lang, t } = useLanguage();
  const { priceOf } = usePlanPrices();
  return (
    <ul className="grid grid-cols-2 gap-x-4 gap-y-7 sm:grid-cols-3 sm:gap-x-5 lg:grid-cols-6 lg:gap-y-9">
      {designs.map(({ slug, template, byEvent }) => {
        const tpl: Template = (event && byEvent[event]) || template;
        return (
          <li key={slug} className="min-w-0">
            <Link
              href={localPath(lang, designPath(slug))}
              className="group block rounded-card no-underline focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-gold"
            >
              <OpeningThumb template={tpl} size="md" sizes="(min-width: 1024px) 184px, (min-width: 640px) 32vw, 46vw" className="aspect-[13/24] shadow-card transition-shadow group-hover:shadow-lift" />
              <h3 className="mt-3 truncate text-[15px] leading-[1.7] font-semibold text-heading">{lang === "km" ? tpl.nameKm : tpl.nameEn}</h3>
              <p className="truncate text-[13px] leading-[1.7] text-muted">{t.tier[tpl.tier]} · {priceOf(tpl.tier, lang).usd}</p>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

/** Questions with their answers open, so readers and search engines see all of them. */
export function OpenFaq({ title, items }: { title: string; items: { q: string; a: string }[] }) {
  const price = usePriceText();
  return (
    <section className={cn(WRAP, "flex flex-col gap-x-20 gap-y-7 py-16 lg:flex-row lg:py-24")}>
      <LandingHeading className="text-heading lg:w-[360px] lg:shrink-0">{title}</LandingHeading>
      <dl className="min-w-0 grow">
        {items.map((item) => (
          <div key={item.q} className="border-b border-line-strong py-5 first:pt-0 last:border-0">
            <dt className="leading-[1.7] font-semibold lg:text-lg">{item.q}</dt>
            <dd className="mt-1 max-w-[620px] leading-[1.8] text-ink-soft">{price(item.a)}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
