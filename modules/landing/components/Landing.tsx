"use client";

import { useEffect, useRef, useState } from "react";
import { useTheme } from "@/components/ui/useTheme";
import type { Template } from "@/lib/mock-data";
import { useAnchorScroll } from "@/modules/landing/hooks/useAnchorScroll";
import { useScrollReveal } from "@/modules/landing/hooks/useScrollReveal";
import type { HomeTemplate } from "@/modules/landing/lib/home-designs";
import { ChatWidget } from "@/modules/assistant/components/ChatWidget";
import { Faq } from "./Faq";
import { FinalCta } from "./FinalCta";
import { Footer } from "./Footer";
import { ForGuests } from "./ForGuests";
import { Hero, WorksWith } from "./Hero";
import { HowItWorks } from "./HowItWorks";
import { Pricing } from "./Pricing";
import { SiteHeader } from "./SiteHeader";
import { TemplatePreview } from "./TemplatePreview";
import { TemplateShowcase } from "./TemplateShowcase";

export function Landing({ homeTemplates, aiChat }: { homeTemplates: HomeTemplate[] | null; aiChat: boolean }) {
  const [preview, setPreview] = useState<Template | null>(null);
  const onClick = useAnchorScroll();
  const page = useRef<HTMLDivElement>(null);
  useScrollReveal(page);
  const { dark } = useTheme();
  // The status bar takes the colour at the top of the page, in both modes.
  useEffect(() => {
    const color = getComputedStyle(document.body).getPropertyValue("--color-hero").trim();
    if (color) document.querySelector('meta[name="theme-color"]')?.setAttribute("content", color);
  }, [dark]);
  return (
    <>
      {/* Quick taps never zoom the page, and a long press on a button doesn't select its label. */}
      <div ref={page} id="top" onClick={onClick} className="bg-page text-body [&_:is(a,button)]:touch-manipulation [&_button]:select-none">
        <SiteHeader />
        <main>
          <Hero />
          <WorksWith />
          <TemplateShowcase home={homeTemplates} onPreview={setPreview} />
          <HowItWorks />
          <ForGuests />
          <Pricing />
          <Faq />
          <FinalCta />
        </main>
        <Footer paths={{ km: "/", en: "/en" }} />
        <ChatWidget ai={aiChat} />
      </div>
      {/* The invitation inside keeps its own colours in dark mode (`.light-surface`). */}
      <TemplatePreview template={preview} onClose={() => setPreview(null)} />
    </>
  );
}
