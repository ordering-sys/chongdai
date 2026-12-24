"use client";

import { useEffect, useState } from "react";
import type { Invitation, Template } from "@/lib/mock-data";
import type { InvitedGuest } from "@/modules/guest/lib/greeting";
import { skipOpening } from "@/modules/guest/lib/skip-opening";
import { WindowWords } from "./Window";

/** A guest who taps several times in a row means only to open the window: for a moment after a skip, a tap presses nothing behind it. */
function ignoreStrayTaps(ms: number) {
  const over = new AbortController();
  window.addEventListener("click", (e) => { if (e.detail > 0) { e.preventDefault(); e.stopPropagation(); } }, { capture: true, signal: over.signal });
  window.setTimeout(() => over.abort(), ms);
}

/**
 * The words over the closed window, as the doors' own middle. Its presence (`.lc-cue`) is
 * what tells the window behind that it is still closed (scene.css). While it opens,
 * another tap or key ends it at once.
 */
export function WaitingWindow({ invitation, template, guest, opening }: { invitation: Invitation; template: Template; guest?: InvitedGuest; opening: boolean }) {
  const [skipped, setSkipped] = useState(false);

  // The window stands at the top of the page: a reload that restores the scroll would show the words over another section.
  useEffect(() => {
    const before = history.scrollRestoration;
    history.scrollRestoration = "manual";
    window.scrollTo(0, 0);
    return () => { history.scrollRestoration = before; };
  }, []);

  useEffect(() => {
    if (!opening) return;
    let timer = 0;
    const skip = () => {
      if (timer) return;
      for (const a of document.getAnimations()) if (a instanceof CSSAnimation && a.animationName.startsWith("lc-open")) a.finish();
      setSkipped(true);
      ignoreStrayTaps(650);
      timer = window.setTimeout(skipOpening, 130);
    };
    // Not a held key: the Enter that opened the page is still repeating.
    const onKey = (e: KeyboardEvent) => { if (!e.repeat) skip(); };
    window.addEventListener("pointerup", skip, true);
    window.addEventListener("keydown", onKey, true);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("pointerup", skip, true);
      window.removeEventListener("keydown", onKey, true);
    };
  }, [opening]);

  return (
    <span data-opening={opening || undefined} data-skip={skipped || undefined} className="lc-cue lc-geo-doors absolute inset-0 block text-[#483653]">
      <WindowWords invitation={invitation} type={template.eventType} guest={guest} />
    </span>
  );
}
