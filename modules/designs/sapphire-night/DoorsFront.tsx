"use client";
/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */

import { useEffect, useLayoutEffect, useRef, useState, type ComponentProps } from "react";
import { cn } from "@/lib/cn";
import { eventType } from "@/lib/event-types";
import { CoverGreeting } from "@/modules/guest/components/opening/CoverGreeting";
import { skipOpening } from "@/modules/guest/lib/skip-opening";
import type { DoorsSpec } from "../types";
import { Corners } from "./Hero";
import { ART, coupleNames, fitWord, upright } from "./palette";
import "./Doors.css";
import "./scene.css";

/** Somebody who taps several times in a row only means to open it: just after a skip, a tap presses nothing that lies behind. */
function swallowTaps(ms: number) {
  const over = new AbortController();
  window.addEventListener("click", (e) => { if (e.detail) { e.preventDefault(); e.stopPropagation(); } }, { capture: true, signal: over.signal });
  window.setTimeout(() => over.abort(), ms);
}

/**
 * What stands in front of the two doors: the heading and the guest's name at the top, the one
 * sapphire that clasps the pulls, the lilies in the lower corners, and the words to tap. As the
 * doors open the sapphire is not left behind: it goes up into the crown over the portrait, where
 * the page's own takes its place (Doors.css has the time line). Another tap or key ends the
 * opening at once. (The doors are one button, so the line that says so is no button of its own.)
 */
export function SapphireDoorsFront({ invitation, template, guest, opening }: ComponentProps<NonNullable<DoorsSpec["Content"]>>) {
  const type = eventType(template.eventType), names = coupleNames(invitation);
  const box = useRef<HTMLSpanElement>(null);
  const [skipped, setSkipped] = useState(false);

  // Where the crown's own sapphire is: measured while the doors are shut, because the portrait still settles as they open.
  useLayoutEffect(() => {
    const el = box.current, home = document.querySelector<HTMLElement>("#invitation .sn-crown-jewel");
    if (!el || !home || opening) return;
    const look = () => {
      const key = el.querySelector<HTMLElement>(".sn-key")!, a = home.getBoundingClientRect(), door = el.getBoundingClientRect();
      if (!a.width) return;
      el.style.setProperty("--fly-x", `${a.left + a.width / 2 - door.left - key.offsetLeft - key.offsetWidth / 2}px`);
      el.style.setProperty("--fly-y", `${a.top + a.height / 2 - door.top - key.offsetTop - key.offsetHeight / 2}px`);
      el.style.setProperty("--fly-s", `${a.width / key.offsetWidth}`);
    };
    look();
    const sizes = new ResizeObserver(look);
    for (const part of [el, home, home.closest(".sn-slot"), home.closest(".sn-frame")]) if (part) sizes.observe(part);
    return () => sizes.disconnect();
  }, [opening]);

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
      for (const a of document.getAnimations()) if (a instanceof CSSAnimation && a.animationName.startsWith("sn-open")) a.finish();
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
    <span ref={box} data-opening={opening || undefined} data-skip={skipped || undefined} className="sn-cue sn-geo-doors absolute inset-0 block text-center text-[#FFF4D9]">
      <span className="sn-door-words">
        <span className="sn-door-plate">
          <img src={ART.crest} width={640} height={180} alt="" aria-hidden className="sn-door-crest" />
          {guest && <CoverGreeting guest={guest} accent="#F8E2AB" />}
          <span lang="km" className="block font-moul text-[clamp(13px,4.3cqw,17px)] leading-[1.9] text-[#F2D59D]">{type.headingKm}</span>
          <span lang="en" className="block font-serif text-[clamp(16px,5.2cqw,20px)] leading-[1.4] text-[#F2D59D] italic">{type.headingEn}</span>
          <span lang="km" className="mt-1 block font-moul leading-[1.9]" style={{ fontSize: fitWord("clamp(16px, 5.8cqw, 23px)", `${names.groomKm} ${names.brideKm}`, "62cqw", 13, 0.84) }}><span className="inline-block font-moul">{names.groomKm}</span> <span className="inline-block font-moul"><span className="text-[.7em] text-[#EDC988]">និង</span> {names.brideKm}</span></span>
          <span lang="en" className="mt-1 block font-serif leading-[1.2] italic" style={{ fontSize: fitWord("clamp(23px, 8.6cqw, 34px)", `${names.groomEn} ${names.brideEn}`, "62cqw", 14, 0.56) }}><span className={cn("inline-block", upright(names.groomEn))}>{names.groomEn}</span> <span className="inline-block"><span className="text-[.78em] text-[#EDC988] not-italic">&amp;</span> <span className={upright(names.brideEn)}>{names.brideEn}</span></span></span>
        </span>
      </span>
      <span className="sn-door-corners"><Corners eager /></span>
      <span aria-hidden className="sn-key"><i className="sn-key-light" /><img src={ART.jewel} width={320} height={368} alt="" /><i className="sn-key-sweep" /><i className="sn-spark" /></span>
      <span className="sn-door-open"><span lang="km">ចុចដើម្បីបើក</span><span lang="en">Tap to open</span></span>
      {opening && <span className="sn-door-skip"><span lang="km">ចុចម្តងទៀតដើម្បីរំលង</span><span lang="en">Tap again to skip</span></span>}
    </span>
  );
}
