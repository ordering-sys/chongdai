"use client";

import { useMemo, useRef, useState } from "react";
import { Button } from "@/components/ui/Button";
import { ChevronRightIcon } from "@/components/ui/Icons";
import { cn } from "@/lib/cn";
import { useContent, useLanguage } from "@/lib/i18n";
import { formatNumber } from "@/lib/khmer";
import type { Template } from "@/lib/mock-data";
import { OpeningThumb } from "@/modules/designs/shared/OpeningThumb";
import { landingContent } from "@/modules/landing/content";
import { homeDesigns, type HomeTemplate } from "@/modules/landing/lib/home-designs";
import { usePlanPrices } from "@/modules/plans/PlanPricesProvider";
import { LandingHeading } from "./LandingHeading";

/** Designs phones start with, whatever the number on wider screens. */
const PHONE_LEAD = 4;

/** The designs staff lead with, by their opening screen (at most four on phones), and a button that shows the rest in place. */
export function TemplateShowcase({ home, onPreview }: { home: HomeTemplate[] | null; onPreview: (template: Template) => void }) {
  const c = useContent(landingContent).templates;
  const { lang, t } = useLanguage();
  const plan = usePlanPrices();
  const { designs, lead } = useMemo(() => homeDesigns(home), [home]);
  const [all, setAll] = useState(false);
  const section = useRef<HTMLElement>(null);

  const toggle = () => {
    setAll(!all);
    // Closing a long list would leave the visitor far down the page.
    if (all) section.current?.scrollIntoView({ block: "start" });
  };

  if (designs.length === 0) return null;

  return (
    <section ref={section} id="templates" className="mx-auto max-w-[1240px] scroll-mt-6 px-5 pt-20 lg:scroll-mt-0 lg:pt-[110px]">
      <div data-reveal="" className="mb-7 max-w-[700px] lg:mb-10">
        <LandingHeading className="text-heading">{c.heading}</LandingHeading>
        <p className="mt-3 max-w-[560px] leading-[1.75] text-ink-soft">{c.lead}</p>
      </div>

      <ul id="template-list" data-guide="templates" className="grid grid-cols-2 gap-x-4 gap-y-7 sm:grid-cols-3 sm:gap-x-5 lg:grid-cols-6 lg:gap-y-9">
        {(all ? designs : designs.slice(0, lead)).map((tpl, i) => {
          const price = plan.priceOf(tpl.tier, lang);
          const name = lang === "km" ? tpl.nameKm : tpl.nameEn;
          return (
            <li
              key={tpl.id}
              data-reveal=""
              // Across a row of six one after another; designs added by "Show all" come in the same way.
              style={{ "--in-delay": `${(i % 6) * 0.07}s`, "--in-rise": "24px" } as React.CSSProperties}
              className={cn("min-w-0", i >= lead && "hero-in", !all && i >= PHONE_LEAD && "max-sm:hidden")}
            >
              {/* Opens the template's preview right here: no sign-in needed just to look. */}
              <button
                type="button"
                onClick={() => onPreview(tpl)}
                aria-label={`${c.preview}: ${name} · ${t.tier[tpl.tier]} · ${price.both}`}
                className="group w-full cursor-pointer rounded-card text-left transition-[scale] duration-[160ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-safe:active:scale-[0.98] focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-gold"
              >
                <OpeningThumb template={tpl} size="md" sizes="(min-width: 1024px) 184px, (min-width: 640px) 32vw, 46vw" className="aspect-[13/24] shadow-card transition-[translate,box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:shadow-lift motion-safe:group-hover:-translate-y-1.5" />
                <span className="mt-3 block truncate text-[15px] leading-[1.7] font-semibold text-heading">{name}</span>
                <span className="block truncate text-[13px] leading-[1.7] text-muted">{t.tier[tpl.tier]} · {price.usd} · {price.riel}</span>
                <span className="mt-0.5 flex items-center gap-1 text-sm leading-[1.7] font-semibold text-heading transition-colors group-hover:text-gold-deep">
                  {c.preview}
                  <ChevronRightIcon size={14} className="transition-[translate] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] motion-safe:group-hover:translate-x-0.5" />
                </span>
              </button>
            </li>
          );
        })}
      </ul>

      {/* Nothing more to show: no button, or a button on phones only when just they hold some back. */}
      {designs.length > Math.min(lead, PHONE_LEAD) && (
      <div className={cn("mt-8 flex justify-center lg:mt-10", designs.length <= lead && "sm:hidden")}>
        <Button variant="outline" onClick={toggle} aria-expanded={all} aria-controls="template-list" className="leading-[1.7]">
          {all ? c.showFewer : c.showAll.replace("{n}", formatNumber(designs.length, lang))}
        </Button>
      </div>
      )}
    </section>
  );
}
