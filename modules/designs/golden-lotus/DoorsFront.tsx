"use client";
/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */

import { useEffect, useLayoutEffect, useRef, useState, type ComponentProps, type CSSProperties } from "react";
import { cn } from "@/lib/cn";
import { eventType } from "@/lib/event-types";
import { CoverGreeting } from "@/modules/guest/components/opening/CoverGreeting";
import { skipOpening } from "@/modules/guest/lib/skip-opening";
import type { DoorsSpec } from "../types";
import { Dew } from "./Closing";
import { ART, coupleNames, fitWord, upright } from "./palette";
import "./Doors.css";
import "./scene.css";

/** The lotus pads on the water: middle and top (shares of `--pad`, from the flower's stem and the water line), width, turn, and the way each drifts off. The front ones stand before the stem, so the flower rises from behind them. */
type PadAt = readonly [x: number, y: number, size: number, turn: number, way: number];
const BACK: PadAt[] = [[-0.62, -0.05, 0.62, 150, -1], [0.6, -0.065, 0.66, 40, 1], [-1.2, -0.03, 0.7, 250, -1], [1.22, -0.04, 0.72, 100, 1]];
const FRONT: PadAt[] = [[-0.86, 0.1, 0.92, 200, -1], [0.88, 0.09, 0.96, 320, 1], [0, 0.03, 1, 12, 0]];

function Pad({ at: [x, y, size, turn, way], dew = false }: { at: PadAt; dew?: boolean }) {
  return <span className="gl-pad" style={{ "--x": x, "--y": y, "--size": size, "--turn": `${turn}deg`, "--way": way } as CSSProperties}><img src={ART.leaf} width={1000} height={1013} alt="" />{dew && <Dew className="gl-near-dew" />}</span>;
}

/** Petals let go as the flower opens: how far each flies (shares of the screen's width and height), its turn, size and delay. And the gold pollen: how far and how late. */
const LOOSE = [[-0.42, -0.3, -210, 0.8, 0], [0.44, -0.26, 190, 0.7, 0.06], [-0.3, 0.2, -150, 0.6, 0.12], [0.34, 0.24, 240, 0.85, 0.1], [-0.12, -0.42, 160, 0.5, 0.16], [0.18, -0.4, -180, 0.55, 0.2]] as const;
const POLLEN = Array.from({ length: 14 }, (_, i) => { const a = i * 2.4, r = 0.16 + ((i * 7) % 10) * 0.026; return [+(Math.cos(a) * r * 1.3).toFixed(3), +(Math.sin(a) * r - 0.08).toFixed(3), +((i % 5) * 0.06).toFixed(2)] as const; });

/** Somebody who taps several times in a row only means to open it: just after a skip, a tap presses nothing that lies behind. */
function swallowTaps(ms: number) {
  const over = new AbortController();
  window.addEventListener("click", (e) => { if (e.detail) { e.preventDefault(); e.stopPropagation(); } }, { capture: true, signal: over.signal });
  window.setTimeout(() => over.abort(), ms);
}

/**
 * The closed flower and what opens it. The bud, the half open and the open flower are three
 * photographs of the same kind of lotus; they give way to each other while the flower goes down
 * to its place at the foot of the arch, where the page's own takes over (Doors.css has the time
 * line). Another tap or key ends the opening at once. (The whole screen is one button, so the
 * line that says so is no button of its own.)
 */
export function GoldenLotusFront({ invitation, template, guest, opening }: ComponentProps<NonNullable<DoorsSpec["Content"]>>) {
  const type = eventType(template.eventType), names = coupleNames(invitation);
  const box = useRef<HTMLSpanElement>(null);
  const [skipped, setSkipped] = useState(false);

  // Where the page's own flower and petals are, measured before the tap: each piece ends exactly there.
  useLayoutEffect(() => {
    const el = box.current, page = document.querySelector<HTMLElement>("#invitation .gl-front");
    if (!el || !page || opening) return;
    const pairs = [[".gl-key", ".gl-bloom"]];
    const look = () => {
      const all = el.getBoundingClientRect();
      for (const [mine, theirs] of pairs) {
        const from = el.querySelector<HTMLElement>(mine), home = page.querySelector<HTMLElement>(theirs)?.getBoundingClientRect();
        if (!from || !home?.width) continue;
        from.style.setProperty("--fly-x", `${home.left + home.width / 2 - all.left - from.offsetLeft - from.offsetWidth / 2}px`);
        from.style.setProperty("--fly-y", `${home.top + home.height / 2 - all.top - from.offsetTop - from.offsetHeight / 2}px`);
        from.style.setProperty("--fly-s", `${home.width / from.offsetWidth}`);
      }
      const arch = page.querySelector(".gl-arch")?.getBoundingClientRect();
      if (arch) { el.style.setProperty("--eye-x", `${arch.left + arch.width / 2 - all.left}px`); el.style.setProperty("--eye-y", `${arch.top + arch.height / 2 - all.top}px`); }
    };
    look();
    const sizes = new ResizeObserver(look);
    for (const part of [el, page, page.querySelector(".gl-slot")]) if (part) sizes.observe(part);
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
      for (const a of document.getAnimations()) if (a instanceof CSSAnimation && a.animationName.startsWith("gl-open")) a.finish();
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
    <span ref={box} data-opening={opening || undefined} data-skip={skipped || undefined} className="gl-cue gl-geo-doors absolute inset-0 block text-center text-[#2B2B2B]">
      <span aria-hidden className="gl-veil" />
      <span aria-hidden className="gl-pads" data-back="">
        <img src={ART.half} width={820} height={613} alt="" className="gl-far-flower" data-side="left" />
        <img src={ART.bud} width={560} height={650} alt="" className="gl-far-flower" data-side="right" />
        {BACK.map((p, i) => <Pad key={i} at={p} />)}
      </span>
      <span aria-hidden className="gl-burst" />
      <span aria-hidden className="gl-key">
        <img src={ART.full} width={1000} height={750} alt="" className="gl-key-full" />
        <img src={ART.half} width={820} height={613} alt="" className="gl-key-half" />
        <img src={ART.bud} width={560} height={650} alt="" fetchPriority="high" className="gl-key-bud" />
      </span>
      <span aria-hidden className="gl-pads">{FRONT.map((p, i) => <Pad key={i} at={p} dew={p[4] === 0} />)}</span>
      <span aria-hidden className="gl-loose">{LOOSE.map((p, i) => <img key={i} src={ART.petal} width={620} height={198} alt="" style={{ "--x": p[0], "--y": p[1], "--turn": `${p[2]}deg`, "--s": p[3], "--late": `${p[4]}s` } as CSSProperties} />)}{POLLEN.map((p, i) => <i key={i} style={{ "--x": p[0], "--y": p[1], "--late": `${p[2]}s` } as CSSProperties} />)}</span>
      <span className="gl-door-words">
        {guest && <CoverGreeting guest={guest} accent="#6F5418" />}
        <span lang="km" className="block font-moul text-[clamp(16px,2.3cqh,22px)] leading-[1.9] text-[#6F5418]">{type.headingKm}</span>
        <span lang="en" className="block font-serif text-[clamp(20px,2.9cqh,28px)] leading-[1.4] text-[#6F5418] italic">{type.headingEn}</span>
        <span lang="km" className="mt-1 block font-moul leading-[1.9]" style={{ fontSize: fitWord("clamp(21px, 3.4cqh, 34px)", `${names.groomKm} ${names.brideKm}`, "min(88cqw, 620px)", 15, 0.84) }}><span className="inline-block font-moul">{names.groomKm}</span> <span className="inline-block font-moul"><span className="text-[.7em] text-[#8A6A1F]">និង</span> {names.brideKm}</span></span>
        <span lang="en" className="mt-1 block font-serif leading-[1.2] italic" style={{ fontSize: fitWord("clamp(32px, 5.2cqh, 54px)", `${names.groomEn} ${names.brideEn}`, "min(88cqw, 620px)", 18, 0.56) }}><span className={cn("inline-block", upright(names.groomEn))}>{names.groomEn}</span> <span className="inline-block"><span className="text-[.78em] text-[#8A6A1F] not-italic">&amp;</span> <span className={upright(names.brideEn)}>{names.brideEn}</span></span></span>
      </span>
      <span className="gl-door-open"><span lang="km">ចុចដើម្បីបើក</span><span lang="en">Tap to open</span></span>
      {opening && <span className="gl-door-skip"><span><span lang="km">ចុចម្តងទៀតដើម្បីរំលង</span><span lang="en">Tap again to skip</span></span></span>}
    </span>
  );
}
