"use client";
/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */

import { useEffect, useState, type ComponentProps } from "react";
import { eventType } from "@/lib/event-types";
import { CoverGreeting } from "@/modules/guest/components/opening/CoverGreeting";
import { skipOpening } from "@/modules/guest/lib/skip-opening";
import type { DoorsSpec } from "../types";
import { Butterfly } from "./Flier";
import { ART, themeVars } from "./palette";
import { Names } from "./text";
import "./scene.css";
import "./Gate.css";

/** Somebody who taps several times in a row only means to open it: just after a skip, a tap presses nothing that lies behind. */
function swallowTaps(ms: number) {
  const over = new AbortController();
  window.addEventListener("click", (e) => { if (e.detail) { e.preventDefault(); e.stopPropagation(); } }, { capture: true, signal: over.signal });
  window.setTimeout(() => over.abort(), ms);
}

/**
 * "The Garden Gate": two leaves of painted lattice round an oval. The garden shows through the
 * lattice and the oval, and in the oval stand their names: the couple's photograph is kept for the
 * page behind. One butterfly sits on the flowers, another flies round the oval; both leave as the
 * gate opens. Another tap or key ends the opening at once.
 */
export function GardenGate({ invitation, template, guest, opening }: ComponentProps<NonNullable<DoorsSpec["Content"]>>) {
  const type = eventType(template.eventType);
  const [skipped, setSkipped] = useState(false);

  // The walk begins at the top of the page: a reload that brings back the scroll would open on another chapter.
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
      for (const a of document.getAnimations()) if (a instanceof CSSAnimation && a.animationName.startsWith("jg-open")) a.finish();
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
    <span data-opening={opening || undefined} data-skip={skipped || undefined} className="jg-gate" style={themeVars(template.theme)}>
      <span aria-hidden className="jg-gate-garden"><img src={ART.garden} width={960} height={1702} alt="" fetchPriority="high" /></span>
      <span aria-hidden className="jg-gate-shade" />
      <span className="jg-gate-names">
        <span lang="km" className="jg-gate-head font-moul text-[16px] leading-[1.9]">{type.headingKm}</span>
        <span lang="en" className="jg-gate-head font-serif text-[20px] leading-[1.4] italic">{type.headingEn}</span>
        <Names invitation={invitation} stack room="57cqw" km={37} en={56} />
      </span>
      {(["left", "right"] as const).map((side) => (
        <span key={side} aria-hidden className="jg-leaf" data-side={side}>
          <img src={side === "left" ? ART.gateLeft : ART.gateRight} width={520} height={2132} alt="" fetchPriority="high" className="jg-leaf-wood" />
          <img src={side === "left" ? ART.stem : ART.spray} width={side === "left" ? 460 : 640} height={side === "left" ? 418 : 529} alt="" className="jg-gate-flower" />
          <span className="jg-plate"><img src={ART.latch} width={360} height={198} alt="" /></span>
        </span>
      ))}
      <span aria-hidden className="jg-bolt"><img src={ART.latchBar} width={400} height={87} alt="" /></span>
      <span aria-hidden className="jg-gate-round"><span><Butterfly kind="emerald" /></span></span>
      <span aria-hidden className="jg-gate-sits"><Butterfly kind="lime" resting /></span>
      {guest && <span className="jg-tag"><CoverGreeting guest={guest} accent="var(--jg-deep)" /></span>}
      <span className="jg-gate-foot">
        <span className="jg-gate-open"><span lang="km">ចុចដើម្បីបើក</span><span lang="en">Tap to open</span></span>
      </span>
      {opening && <span className="jg-gate-skip"><span><span lang="km">ចុចម្តងទៀតដើម្បីរំលង</span><span lang="en">Tap again to skip</span></span></span>}
    </span>
  );
}
