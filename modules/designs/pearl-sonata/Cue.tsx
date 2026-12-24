"use client";

import { useEffect, useState } from "react";
import type { Invitation, Template } from "@/lib/mock-data";
import type { InvitedGuest } from "@/modules/guest/lib/greeting";
import { skipOpening } from "@/modules/guest/lib/skip-opening";
import { CaseWords } from "./Case";
import { areLong, coupleNames } from "./palette";

/** Somebody who taps several times in a row only means to open the case: just after a skip, a tap presses nothing that lies behind it. */
function swallowTaps(ms: number) {
  const over = new AbortController();
  window.addEventListener("click", (e) => { if (e.detail) { e.preventDefault(); e.stopPropagation(); } }, { capture: true, signal: over.signal });
  window.setTimeout(() => over.abort(), ms);
}

/**
 * The words over the closed case, as the doors' own middle. While it is there (`.ps-cue`) the
 * case behind it knows that it is still shut (case.css). As it opens, another tap or key ends
 * the opening at once.
 */
export function WaitingCase({ invitation, template, guest, opening }: { invitation: Invitation; template: Template; guest?: InvitedGuest; opening: boolean }) {
  const [skipped, setSkipped] = useState(false);

  // The case stands at the top of the page: a reload that brings back the scroll would show the words over another section.
  useEffect(() => {
    const usual = history.scrollRestoration;
    history.scrollRestoration = "manual";
    window.scrollTo(0, 0);
    return () => { history.scrollRestoration = usual; };
  }, []);

  useEffect(() => {
    if (!opening) return;
    let timer = 0;
    const over = new AbortController(), listen = { capture: true, signal: over.signal };
    const skip = () => {
      if (timer) return;
      for (const a of document.getAnimations()) if (a instanceof CSSAnimation && a.animationName.startsWith("ps-open")) a.finish();
      setSkipped(true);
      swallowTaps(650);
      timer = window.setTimeout(skipOpening, 130);
    };
    window.addEventListener("pointerup", skip, listen);
    // Not a held key: the Enter that opened the case is still repeating.
    window.addEventListener("keydown", (e) => { if (!e.repeat) skip(); }, listen);
    return () => { window.clearTimeout(timer); over.abort(); };
  }, [opening]);

  return (
    <span data-long={areLong(coupleNames(invitation))} data-opening={opening || undefined} data-skip={skipped || undefined} className="ps-cue ps-geo-doors absolute inset-0 block text-[#392936]">
      <CaseWords type={template.eventType} guest={guest} />
    </span>
  );
}
