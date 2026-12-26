"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import type { InvitedGuest } from "@/modules/guest/lib/greeting";
import { skipOpening } from "@/modules/guest/lib/skip-opening";
import { Waiting } from "./Words";

/** Somebody who taps several times in a row only means to open it: just after a skip, a tap presses nothing that lies behind. */
function swallowTaps(ms: number) {
  const over = new AbortController();
  window.addEventListener("click", (e) => { if (e.detail) { e.preventDefault(); e.stopPropagation(); } }, { capture: true, signal: over.signal });
  window.setTimeout(() => over.abort(), ms);
}

/**
 * The greeting and the label over the first scene, as the doors' own middle. While it is
 * there (`.gh-cue`) the page behind knows that it is still before dawn (scene.css). The names
 * are the page's own: they stand as much higher as the greeting needs, and come down to their
 * place at the end. As it opens, another tap or key ends the opening at once.
 */
export function WaitingForSun({ guest, opening }: { guest?: InvitedGuest; opening: boolean }) {
  const [skipped, setSkipped] = useState(false);
  const box = useRef<HTMLSpanElement>(null);

  // How much room the greeting takes, for the names over it.
  useLayoutEffect(() => {
    const el = box.current, words = el?.querySelector<HTMLElement>(".gh-waiting"), first = document.querySelector<HTMLElement>(".gh-first");
    if (!words || !first) return;
    const look = () => first.style.setProperty("--wait", `${words.offsetHeight}px`);
    look();
    const sizes = new ResizeObserver(look);
    sizes.observe(words);
    return () => { sizes.disconnect(); first.style.removeProperty("--wait"); };
  }, []);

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
      for (const a of document.getAnimations()) if (a instanceof CSSAnimation && a.animationName.startsWith("gh-open")) a.finish();
      setSkipped(true);
      swallowTaps(650);
      timer = window.setTimeout(skipOpening, 90);
    };
    window.addEventListener("pointerup", skip, listen);
    // Not a held key: the Enter that opened it is still repeating.
    window.addEventListener("keydown", (e) => { if (!e.repeat) skip(); }, listen);
    return () => { window.clearTimeout(timer); over.abort(); };
  }, [opening]);

  return (
    <span ref={box} data-opening={opening || undefined} data-skip={skipped || undefined} className="gh-cue gh-geo-doors absolute inset-0 block">
      <Waiting guest={guest} />
    </span>
  );
}
