"use client";

import { useState } from "react";
import { ChevronRightIcon } from "@/components/ui/Icons";
import { cn } from "@/lib/cn";
import { useContent } from "@/lib/i18n";
import { landingContent } from "@/modules/landing/content";
import { LandingHeading } from "./LandingHeading";

/** Questions with a line between them; the answer opens under its question, one at a time. */
export function Faq() {
  const c = useContent(landingContent).faq;
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" data-guide="faq" className="mx-auto max-w-[1140px] scroll-mt-6 lg:scroll-mt-0 px-5 py-20 lg:py-[140px]">
      <div className="flex flex-col gap-x-20 gap-y-5 lg:flex-row">
        <div data-reveal="" className="lg:w-[300px] lg:shrink-0">
          <LandingHeading className="text-heading">{c.title}</LandingHeading>
        </div>
        <ul className="min-w-0 grow">
          {c.items.map((item, i) => {
            const isOpen = open === i;
            const id = `faq-${i}`;
            return (
              <li key={item.q} data-reveal="" className="border-b border-line-strong">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={id}
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex min-h-[60px] lg:min-h-[72px] w-full cursor-pointer items-center justify-between gap-4 py-2 text-left leading-[1.7] font-semibold transition-colors hover:text-gold-deep active:text-gold-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold lg:text-lg"
                >
                  <span>{item.q}</span>
                  <ChevronRightIcon size={20} className={cn("shrink-0 text-gold-ink transition-transform", isOpen ? "-rotate-90" : "rotate-90")} />
                </button>
                {/* Stays in the page while closed; `invisible` keeps it from being read out or tabbed into. */}
                <div
                  id={id}
                  className={cn(
                    "grid transition-[grid-template-rows,opacity,visibility] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]",
                    isOpen ? "visible grid-rows-[1fr] opacity-100" : "invisible grid-rows-[0fr] opacity-0",
                  )}
                >
                  <div className="min-h-0 overflow-hidden">
                    <p className="max-w-[620px] pb-6 leading-[1.8] text-ink-soft">{item.a}</p>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
