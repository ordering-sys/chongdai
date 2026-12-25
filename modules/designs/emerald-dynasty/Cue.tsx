"use client";

import { useEffect, useState } from "react";
import type { Invitation, Template } from "@/lib/mock-data";
import type { InvitedGuest } from "@/modules/guest/lib/greeting";
import { skipOpening } from "@/modules/guest/lib/skip-opening";
import { areLong, coupleNames } from "./palette";
import { CoverWords } from "./Panels";

/** Somebody who taps several times in a row only means to open it: just after a skip, a tap presses nothing that lies behind. */
function swallowTaps(ms: number) {
  const over = new AbortController();
  window.addEventListener("click", (e) => { if (e.detail) { e.preventDefault(); e.stopPropagation(); } }, { capture: true, signal: over.signal });
  window.setTimeout(() => over.abort(), ms);
}

/**
 * The words over the closed panels, as the doors' own middle. While they are there (`.ed-cue`)
 * the page behind knows that it is still shut (scene.css). They are one layer over both
 * panels, so no name is ever cut by the seam. As it opens, another tap or key ends the
 * opening at once.
 */
export function WaitingSeal({ invitation: inv, template, guest, opening }: { invitation: Invitation; template: Template; guest?: InvitedGuest; opening: boolean }) {
  const [skipped, setSkipped] = useState(false);
  const names = coupleNames(inv);

  // The first scene is at the top of the page: a reload that brings back the scroll would open on another section.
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
      for (const a of document.getAnimations()) if (a instanceof CSSAnimation && a.animationName.startsWith("ed-open")) a.finish();
      setSkipped(true);
      swallowTaps(650);
      timer = window.setTimeout(skipOpening, 130);
    };
    window.addEventListener("pointerup", skip, listen);
    // Not a held key: the Enter that opened it is still repeating.
    window.addEventListener("keydown", (e) => { if (!e.repeat) skip(); }, listen);
    return () => { window.clearTimeout(timer); over.abort(); };
  }, [opening]);

  return (
    <span data-long={areLong(names)} data-opening={opening || undefined} data-skip={skipped || undefined} className="ed-cue ed-geo-doors absolute inset-0 block">
      <CoverWords type={template.eventType} names={names} date={inv.eventDate} guest={guest} />
    </span>
  );
}
