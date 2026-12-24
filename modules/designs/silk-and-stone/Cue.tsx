"use client";

import { useEffect, useState } from "react";
import type { Invitation, Template } from "@/lib/mock-data";
import type { InvitedGuest } from "@/modules/guest/lib/greeting";
import { skipOpening } from "@/modules/guest/lib/skip-opening";
import { WallWords } from "./Walls";

/**
 * The words on the closed walls, as the doors' own middle. Its presence (`.ss-cue`) is
 * what tells the courtyard behind that the walls are up (scene.css). While they open,
 * another tap or key ends it at once.
 */
export function WaitingWalls({ invitation, template, guest, opening }: { invitation: Invitation; template: Template; guest?: InvitedGuest; opening: boolean }) {
  const [skipped, setSkipped] = useState(false);

  // The walls stand at the top of the page: a reload that restores the scroll would show them over another section.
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
      for (const a of document.getAnimations()) if (a instanceof CSSAnimation && a.animationName.startsWith("ss-open")) a.finish();
      setSkipped(true);
      // The walls take a moment to go, so the tap that skips doesn't also press what is behind them.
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
    <span data-opening={opening || undefined} data-skip={skipped || undefined} className="ss-cue ss-geo-doors absolute inset-0 block text-[#282723]">
      <WallWords invitation={invitation} type={template.eventType} guest={guest} />
    </span>
  );
}
