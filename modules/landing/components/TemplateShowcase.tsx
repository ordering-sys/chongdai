"use client";

import { useRef } from "react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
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
  const goal = useRef({ left: 0, at: -Infinity });

  // Swiping or wheeling the row takes over from the arrows.
  const forget = () => {
    goal.current.at = -Infinity;
  };

  // One card at a time on phones, two on wider screens.
  const slide = (dir: 1 | -1) => {
    const el = track.current;
    const card = el?.querySelector("li");
    if (!el || !card) return;
    const step = card.offsetWidth + (parseFloat(getComputedStyle(el).columnGap) || 0);
    const by = dir * step * (el.clientWidth > step * 3 ? 2 : 1);
    // A quick second press continues from where the first one is heading, not from halfway there.
    const now = performance.now();
    const from = now - goal.current.at < 1500 ? goal.current.left : el.scrollLeft;
    const left = Math.max(0, Math.min(from + by, el.scrollWidth - el.clientWidth));
    goal.current = { left, at: now };
    el.scrollTo({ left, behavior: reduce ? "auto" : "smooth" });
  };

  const arrow =
    "flex size-[52px] cursor-pointer items-center justify-center rounded-card border border-line-strong bg-raised text-heading transition-[color,background-color,scale] duration-[160ms] ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-sand-light active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold";

  return (
    <section id="templates" className="scroll-mt-6 lg:scroll-mt-0 pt-20 lg:pt-[140px]">
      <div>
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

        <ul ref={track} onPointerDown={forget} onWheel={forget} className="flex snap-x snap-proximity scroll-px-[max(20px,calc(50vw-600px))] gap-5 overflow-x-auto overscroll-x-contain px-[max(20px,calc(50vw-600px))] py-1 scrollbar-none lg:gap-8">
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
                  className="group w-full cursor-pointer rounded-card text-left transition-[scale] duration-[160ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-safe:active:scale-[0.98] focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-gold"
                >
                  <OpeningThumb template={tpl} size="lg" sizes="264px" className="aspect-[13/24] shadow-card" />
                  <span className="mt-5 block truncate text-lg leading-[1.7] font-semibold text-heading">{name}</span>
                  <span className="block text-sm leading-[1.7] text-muted">{t.tier[tpl.tier]} · {price.usd} · {price.riel}</span>
                  <span className="mt-1.5 flex items-center gap-1 text-[15px] leading-[1.7] font-semibold text-heading transition-colors group-hover:text-gold-deep">
                    {c.preview}
                    <ChevronRightIcon size={15} className="transition-[translate] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] motion-safe:group-hover:translate-x-0.5" />
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
