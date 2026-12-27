"use client";

import { useRef } from "react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { Reveal } from "@/components/motion/Motion";
import { ChevronRightIcon } from "@/components/ui/Icons";
import { useContent, useLanguage } from "@/lib/i18n";
import { templates, type Template } from "@/lib/mock-data";
import { OpeningThumb } from "@/modules/designs/shared/OpeningThumb";
import { landingContent } from "@/modules/landing/content";
import { usePlanPrices } from "@/modules/plans/PlanPricesProvider";
import { oneDesignEach } from "@/modules/templates/lib/one-design-each";
import { LandingHeading } from "./LandingHeading";

/** Shown first, as a mix of colours and openings; every other design follows. */
const LEAD = ["emerald", "heritage", "parisian", "sapphire", "pavilion", "scarlet", "kite", "orchid"];
const rank = (id: string) => (LEAD.includes(id) ? LEAD.indexOf(id) : LEAD.length);
const shown = oneDesignEach(templates).toSorted((a, b) => rank(a.id) - rank(b.id));

/** Every design by its opening screen, in a row that slides off both edges of the page. */
export function TemplateShowcase({ onPreview }: { onPreview: (template: Template) => void }) {
  const c = useContent(landingContent).templates;
  const { lang, t } = useLanguage();
  const plan = usePlanPrices();
  const reduce = useReducedMotion();
  const track = useRef<HTMLUListElement>(null);

  // One card at a time on phones, two on wider screens.
  const slide = (dir: 1 | -1) => {
    const el = track.current;
    const card = el?.querySelector("li");
    if (!el || !card) return;
    const step = card.offsetWidth + (parseFloat(getComputedStyle(el).columnGap) || 0);
    el.scrollBy({ left: dir * step * (el.clientWidth > step * 3 ? 2 : 1), behavior: reduce ? "auto" : "smooth" });
  };

  const arrow =
    "flex size-[52px] cursor-pointer items-center justify-center rounded-card border border-line-strong bg-raised text-heading transition-colors hover:bg-sand-light focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold";

  return (
    <section id="templates" className="scroll-mt-6 lg:scroll-mt-0 pt-20 lg:pt-[140px]">
      <Reveal>
        <div className="mx-auto mb-8 flex max-w-[1240px] flex-col gap-6 px-5 lg:mb-14 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-[700px]">
            <LandingHeading className="text-heading">{c.heading}</LandingHeading>
            <p className="mt-4 max-w-[560px] text-ink-soft leading-[1.75] lg:text-lg">{c.lead}</p>
          </div>
          <div className="flex gap-2.5">
            <button type="button" aria-label={c.prev} onClick={() => slide(-1)} className={arrow}>
              <ChevronRightIcon size={22} className="rotate-180" />
            </button>
            <button type="button" aria-label={c.next} onClick={() => slide(1)} className={arrow}>
              <ChevronRightIcon size={22} />
            </button>
          </div>
        </div>

        <ul ref={track} className="flex snap-x snap-proximity scroll-px-[max(20px,calc(50vw-600px))] gap-5 overflow-x-auto px-[max(20px,calc(50vw-600px))] py-1 scrollbar-none lg:gap-8">
          {shown.map((tpl) => {
            const price = plan.priceOf(tpl.tier, lang);
            const name = lang === "km" ? tpl.nameKm : tpl.nameEn;
            return (
              <li key={tpl.id} className="w-[220px] shrink-0 snap-start lg:w-[264px]">
                {/* Opens the template's preview right here: no sign-in needed just to look. */}
                <button
                  type="button"
                  onClick={() => onPreview(tpl)}
                  aria-label={`${c.preview}: ${name} · ${t.tier[tpl.tier]} · ${price.both}`}
                  className="group w-full cursor-pointer rounded-card text-left focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-gold"
                >
                  <OpeningThumb template={tpl} size="lg" sizes="264px" className="aspect-[13/24] shadow-card transition-shadow group-hover:shadow-lift" />
                  <span className="mt-5 block truncate text-lg leading-[1.7] font-semibold text-heading">{name}</span>
                  <span className="block text-sm leading-[1.7] text-muted">{t.tier[tpl.tier]} · {price.usd} · {price.riel}</span>
                  <span className="mt-1.5 flex items-center gap-1 text-[15px] leading-[1.7] font-semibold text-heading group-hover:underline">
                    {c.preview}
                    <ChevronRightIcon size={15} />
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </Reveal>
    </section>
  );
}
