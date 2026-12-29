"use client";
/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */

import { useEffect, useState, type ComponentProps } from "react";
import { cn } from "@/lib/cn";
import { eventType } from "@/lib/event-types";
import { CoverGreeting } from "@/modules/guest/components/opening/CoverGreeting";
import { skipOpening } from "@/modules/guest/lib/skip-opening";
import type { DoorsSpec } from "../types";
import { RoyalFrame } from "./art";
import { ART, coupleNames, fitWord, themeVars, upright } from "./palette";
import "./Doors.css";
import "./scene.css";

/** Somebody who taps several times in a row only means to open it: just after a skip, a tap presses nothing that lies behind. */
function swallowTaps(ms: number) {
  const over = new AbortController();
  window.addEventListener("click", (e) => { if (e.detail) { e.preventDefault(); e.stopPropagation(); } }, { capture: true, signal: over.signal });
  window.setTimeout(() => over.abort(), ms);
}

/**
 * The closed doors and how they open (Doors.css has the time line). Each leaf carries its own
 * half of the round plate and its own ring; the bolt lies across both and is drawn aside
 * first. Under them the page already stands in its settled place, so nothing jumps when
 * they are gone. Another tap or key ends the opening at once. (The whole screen is one button,
 * so the line that says so is no button of its own.)
 */
export function RoyalFrameFront({ invitation, template, guest, opening }: ComponentProps<NonNullable<DoorsSpec["Content"]>>) {
  const type = eventType(template.eventType), names = coupleNames(invitation);
  const [skipped, setSkipped] = useState(false);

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
      for (const a of document.getAnimations()) if (a instanceof CSSAnimation && a.animationName.startsWith("rf-open")) a.finish();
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
    <span data-opening={opening || undefined} data-skip={skipped || undefined} className="rf-doors absolute inset-0 block text-center" style={themeVars(template.theme)}>
      <span aria-hidden className="rf-door-shade" />
      <span aria-hidden className="rf-seam" />
      {(["left", "right"] as const).map((side) => (
        <span key={side} aria-hidden className="rf-leaf" data-side={side}>
          <span className="rf-leaf-face rf-lacquered">
            <RoyalFrame color="var(--rf-accent)" className="rf-leaf-frame" corner="clamp(44px, 9cqh, 104px)" />
            {side === "right" && <img src={ART.spray} width={620} height={1310} alt="" className="rf-door-spray" />}
            <span className="rf-half-plate"><img src={ART.plate} width={440} height={440} alt="" fetchPriority="high" /></span>
            <img src={ART.pull} width={170} height={188} alt="" className="rf-pull" />
          </span>
          <span className="rf-leaf-edge" />
        </span>
      ))}
      <span aria-hidden className="rf-bolt"><img src={ART.bolt} width={460} height={58} alt="" /></span>
      <span aria-hidden className="rf-door-glint" />

      <span className="rf-door-top">
        {guest && <CoverGreeting guest={guest} accent="#F3D893" />}
        <span lang="km" className="block font-moul text-[clamp(16px,2.4cqh,24px)] leading-[1.9]">{type.headingKm}</span>
        <span lang="en" className="block font-serif text-[clamp(20px,3cqh,30px)] leading-[1.4] italic">{type.headingEn}</span>
      </span>
      <span className="rf-plaque">
        <span lang="km" className="block font-moul leading-[1.9]" style={{ fontSize: fitWord("clamp(18px, 2.9cqh, 30px)", `${names.groomKm} ${names.brideKm}`, "min(68cqw, 470px)", 14, 0.84) }}><span className="inline-block font-moul">{names.groomKm}</span> <span className="inline-block font-moul"><span className="text-[.7em] text-[var(--rf-bg)]">និង</span> {names.brideKm}</span></span>
        <span lang="en" className="block font-serif leading-[1.25] italic" style={{ fontSize: fitWord("clamp(27px, 4.4cqh, 46px)", `${names.groomEn} ${names.brideEn}`, "min(68cqw, 470px)", 17, 0.56) }}><span className={cn("inline-block", upright(names.groomEn))}>{names.groomEn}</span> <span className="inline-block"><span className="text-[.78em] text-[var(--rf-bg)] not-italic">&amp;</span> <span className={upright(names.brideEn)}>{names.brideEn}</span></span></span>
      </span>
      <span className="rf-door-open"><span lang="km">ចុចដើម្បីបើក</span><span lang="en">Tap to open</span></span>
      {opening && <span className="rf-door-skip"><span><span lang="km">ចុចម្តងទៀតដើម្បីរំលង</span><span lang="en">Tap again to skip</span></span></span>}
    </span>
  );
}
