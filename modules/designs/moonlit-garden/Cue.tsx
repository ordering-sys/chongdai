"use client";

import { useEffect } from "react";
import { cn } from "@/lib/cn";
import { skipOpening } from "@/modules/guest/lib/skip-opening";

/**
 * All the doors hold. The pond, the waiting light and its words are in the page
 * beneath (./Hero), so this one's presence (`.mg-cue`) is what tells the page to be
 * closed (opening.css). While the page opens, another tap or key ends it at once.
 */
export function WaitingLight({ opening }: { opening: boolean }) {
  // The pond is at the top of the page: a reload that restores the scroll would show the doors over another section.
  useEffect(() => {
    const before = history.scrollRestoration;
    history.scrollRestoration = "manual";
    window.scrollTo(0, 0);
    return () => { history.scrollRestoration = before; };
  }, []);

  useEffect(() => {
    if (!opening) return;
    let timer = 0;
    const settle = () => {
      for (const a of document.getAnimations()) if (a instanceof CSSAnimation && a.animationName.startsWith("mg-open")) a.finish();
    };
    // The doors stay a moment longer, so the tap that skips doesn't also press what is under them.
    const onPointer = () => { settle(); window.clearTimeout(timer); timer = window.setTimeout(skipOpening, 120); };
    // Not a held key: the Enter that opened the page is still repeating.
    const onKey = (e: KeyboardEvent) => { if (!e.repeat) onPointer(); };
    window.addEventListener("pointerup", onPointer, true);
    window.addEventListener("keydown", onKey, true);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("pointerup", onPointer, true);
      window.removeEventListener("keydown", onKey, true);
    };
  }, [opening]);

  return (
    <span className="mg-cue absolute inset-0 block">
      <span aria-hidden className={cn("absolute inset-x-0 bottom-[max(1.6rem,env(safe-area-inset-bottom))] block text-center text-[14px] font-medium text-[#F8F6FA] opacity-0 [text-shadow:0_1px_4px_#141a2d] motion-reduce:hidden", opening && "transition-opacity delay-300 duration-300 opacity-90!")}>
        <span lang="km" className="leading-[1.8]">ចុចម្ដងទៀតដើម្បីរំលង</span>
        <span lang="en">Tap again to skip</span>
      </span>
    </span>
  );
}
