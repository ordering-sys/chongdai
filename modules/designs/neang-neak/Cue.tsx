"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import type { Invitation, Template } from "@/lib/mock-data";
import type { InvitedGuest } from "@/modules/guest/lib/greeting";
import { skipOpening } from "@/modules/guest/lib/skip-opening";
import { coupleNames } from "./palette";
import { Skip, Waiting } from "./Words";

/** Somebody who taps several times in a row only means to open it: just after a skip, a tap presses nothing that lies behind. */
function swallowTaps(ms: number) {
  const over = new AbortController();
  window.addEventListener("click", (e) => { if (e.detail) { e.preventDefault(); e.stopPropagation(); } }, { capture: true, signal: over.signal });
  window.setTimeout(() => over.abort(), ms);
}

/**
 * The greeting and the label over the first scene, as the doors' own middle. While it is
 * there (`.nn-cue`) the page behind knows that it is still under the water (scene.css). As it
 * opens, another tap or key ends the opening at once, and a line says so. (The doors are one
 * button, so that line is no button of its own.)
 */
export function AtThePool({ invitation, template, guest, opening }: { invitation: Invitation; template: Template; guest?: InvitedGuest; opening: boolean }) {
  const [skipped, setSkipped] = useState(false);
  const box = useRef<HTMLSpanElement>(null);

  // How much room the greeting takes: the pearl and the arch wait under it, however long the guest's name is.
  useLayoutEffect(() => {
    const el = box.current, words = el?.querySelector<HTMLElement>(".nn-waiting-words"), first = document.querySelector<HTMLElement>(".nn-first");
    if (!el || !words) return;
    const look = () => { for (const e of [el, first]) e?.style.setProperty("--wait", `${words.offsetHeight}px`); };
    look();
    const sizes = new ResizeObserver(look);
    sizes.observe(words);
    return () => { sizes.disconnect(); first?.style.removeProperty("--wait"); };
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
      for (const a of document.getAnimations()) if (a instanceof CSSAnimation && a.animationName.startsWith("nn-open")) a.finish();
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
    <span ref={box} data-opening={opening || undefined} data-skip={skipped || undefined} className="nn-cue nn-geo-doors absolute inset-0 block">
      <Waiting type={template.eventType} names={coupleNames(invitation)} guest={guest} />
      {opening && <Skip />}
    </span>
  );
}
