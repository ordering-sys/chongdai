"use client";

import { useEffect, useRef, useState, type ComponentProps } from "react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { eventType } from "@/lib/event-types";
import { CoverGreeting } from "@/modules/guest/components/opening/CoverGreeting";
import { skipOpening } from "@/modules/guest/lib/skip-opening";
import type { DoorsSpec } from "../types";
import { Leaf, Lock, Sill } from "./Leaf";
import { themeVars } from "./palette";
import { longNames, Names } from "./text";
import "./scene.css";
import "./opening.css";

/** Seconds from the tap: the doors move, the doors stand open, the page is the guest's. The time lines in opening.css and of the lantern (scene.css, data-phase="arrive") follow it: change them together. */
const OPENING = { start: 0.9, end: 2.2, total: 3.6 };

/** Somebody who taps several times in a row only means to open it: just after a skip, a tap presses nothing that lies behind. */
function swallowTaps(ms: number) {
  const over = new AbortController();
  window.addEventListener("click", (e) => { if (e.detail) { e.preventDefault(); e.stopPropagation(); } }, { capture: true, signal: over.signal });
  window.setTimeout(() => over.abort(), ms);
}

/**
 * "The Lantern Arrival": the two doors of a dark riverside pavilion. Behind their turned posts lies the
 * page itself, its river and its far lights; an egret goes by there now and then, a lantern burns on the
 * sill and moonlight passes over the silver. A tap lets one drifting light reach the lock: its stone
 * lights up, the lotus turns, and the shell swings both leaves on their outer hinges; the lantern's own way in belongs
 * to the page (Hero.tsx). Another tap or key ends it at once. Nothing here waits for a film.
 */
function LanternArrival({ invitation, template, guest, opening }: ComponentProps<NonNullable<DoorsSpec["Content"]>>) {
  const type = eventType(template.eventType), long = longNames(invitation);
  const reduced = useReducedMotion();
  const gate = useRef<HTMLSpanElement>(null);
  const [skipped, setSkipped] = useState(false), [bird, setBird] = useState(false);

  // The egret that passes behind the posts is fetched last, when everything the doors need is there.
  useEffect(() => {
    if (reduced || (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData) return;
    let id = 0;
    const soon = () => { id = window.setTimeout(() => setBird(true), 1200); };
    if (document.readyState === "complete") soon();
    else window.addEventListener("load", soon, { once: true });
    return () => { window.clearTimeout(id); window.removeEventListener("load", soon); };
  }, [reduced]);

  // The way in begins at the top of the page: a reload that brings back the scroll would open on another scene.
  useEffect(() => {
    const usual = history.scrollRestoration;
    history.scrollRestoration = "manual";
    window.scrollTo(0, 0);
    return () => { history.scrollRestoration = usual; };
  }, []);

  useEffect(() => {
    if (!opening) return;
    const over = new AbortController(), listen = { capture: true, signal: over.signal };
    let done = 0;
    const skip = () => {
      if (done) return;
      setSkipped(true);
      swallowTaps(650);
      done = window.setTimeout(skipOpening, 90);
    };
    window.addEventListener("pointerup", skip, listen);
    // Not a held key: the Enter that opened it is still repeating.
    window.addEventListener("keydown", (e) => { if (!e.repeat) skip(); }, listen);
    return () => { window.clearTimeout(done); over.abort(); };
  }, [opening]);

  return (
    <span ref={gate} data-live data-opening={opening || undefined} data-skip={skipped || undefined} data-guest={guest ? "" : undefined} data-long={long || undefined} className="wm-gate" style={themeVars(template.theme)}>
      <span aria-hidden className="wm-dusk" />
      {bird && <span aria-hidden className="wm-bird"><i /></span>}
      <span aria-hidden className="wm-cross" />
      <span aria-hidden className="wm-wall"><i data-side="left" /><i data-side="right" /><b /></span>
      <Sill />
      <Lock />
      <span className="wm-field">
        {guest && <span className="wm-tag"><CoverGreeting guest={guest} accent={template.theme.accent} /></span>}
        <span className="wm-heading">
          <span lang="km" className="font-moul">{type.headingKm}</span>
          <span lang="en" className="font-serif italic">{type.headingEn}</span>
        </span>
        <Names invitation={invitation} km={23} en={37} room="min(100vw, var(--dw)) - 60px" />
      </span>
      <span className="wm-ask"><span className="wm-ask-button"><span lang="km">ចុចដើម្បីបើក</span><span lang="en">Tap to open</span></span></span>
      {opening && <span className="wm-skip"><span lang="km">ចុចម្តងទៀតដើម្បីរំលង</span><span lang="en">Tap again to skip</span></span>}
    </span>
  );
}

/** The shell owns the swing: opening.css only gives its two panels the leaves' own places. */
export const waterMoonDoors: DoorsSpec = {
  hinged: true,
  opening: OPENING,
  panelBg: () => "transparent",
  Panel: Leaf,
  Content: LanternArrival,
};
