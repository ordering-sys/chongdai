"use client";

import { useEffect } from "react";
import { cn } from "@/lib/cn";
import { TapWords } from "./Envelope";

/**
 * All the doors show: a breath of light round the wax and what to do. The
 * envelope itself is in the page beneath (./Hero), so its presence here
 * (`.pl-cue`) is also what tells the page to be a sealed letter (opening.css).
 */
export function SealCue({ opening }: { opening: boolean }) {
  // The letter is at the top of the page: a reload that restores the scroll would show the doors over another chapter.
  useEffect(() => {
    const before = history.scrollRestoration;
    history.scrollRestoration = "manual";
    window.scrollTo(0, 0);
    return () => { history.scrollRestoration = before; };
  }, []);

  // A second tap (or key) while it opens goes straight to the last frame.
  useEffect(() => {
    if (!opening) return;
    const finish = () => {
      for (const a of document.getAnimations()) if (a instanceof CSSAnimation && a.animationName.startsWith("pl-open")) a.finish();
    };
    window.addEventListener("pointerdown", finish, true);
    window.addEventListener("keydown", finish, true);
    return () => {
      window.removeEventListener("pointerdown", finish, true);
      window.removeEventListener("keydown", finish, true);
    };
  }, [opening]);

  return (
    <span className={cn("pl-cue absolute inset-0 block transition-opacity duration-200 [container-type:inline-size]", opening && "opacity-0")}>
      <span className="pl-geo pl-geo-window absolute inset-0 block">
        <span
          aria-hidden
          className="pl-hint absolute block aspect-square rounded-full border-2 border-white/90"
          style={{ top: "var(--seal-y)", left: "50%", width: "calc(var(--w) * 0.25)", translate: "-50% -50%" }}
        />
        <TapWords />
      </span>
    </span>
  );
}
