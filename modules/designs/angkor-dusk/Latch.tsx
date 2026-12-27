"use client";

import { useEffect, useState, type ComponentProps } from "react";
import { eventType } from "@/lib/event-types";
import { CoverGreeting } from "@/modules/guest/components/opening/CoverGreeting";
import { skipOpening } from "@/modules/guest/lib/skip-opening";
import type { DoorsSpec } from "../types";
import { Art, Lily, Stone } from "./art";
import { DuskAir } from "./DuskAir";
import "./doors.css";

/** The stone gateway the leaves hang in. The guest walks through it as they open. */
export function Gateway({ opening }: { opening: boolean }) {
  return <span aria-hidden className="ad-gateway" data-opening={opening || undefined}><Stone /></span>;
}

export function DuskLatch({ template, invitation: inv, guest, opening }: ComponentProps<NonNullable<DoorsSpec["Content"]>>) {
  const type = eventType(template.eventType);
  const short = (s: string) => s.trim().split(/\s+/).at(-1) ?? "";
  const [ready, setReady] = useState(false);
  // A second tap, or any key, ends the opening early. Not at once, so a double tap still sees the doors move.
  useEffect(() => {
    if (!opening) return;
    const over = new AbortController();
    const timer = window.setTimeout(() => {
      setReady(true);
      window.addEventListener("pointerup", skipOpening, { signal: over.signal });
      window.addEventListener("keydown", (e) => { if (!e.repeat) skipOpening(); }, { signal: over.signal });
    }, 450);
    return () => { clearTimeout(timer); over.abort(); };
  }, [opening]);

  return (
    <>
    <span aria-hidden className="ad-dusk-light" data-opening={opening || undefined} />
    <DuskAir className="ad-latch-air" />
    <span className="ad-latch" data-opening={opening || undefined} data-guest={guest ? "" : undefined}>
      <span className="ad-latch-top">
        {guest && <CoverGreeting guest={guest} accent="#F0D89A" />}
        <span lang="en" className="font-serif text-xl italic">{type.headingEn}</span>
        <span lang="km" className="font-moul leading-loose">{type.headingKm}</span>
      </span>
      <span aria-hidden className="ad-latch-lock">
        <Art name="clasp-bar" w={420} h={66} eager className="ad-latch-bar" />
        <Art name="lotus-2-half" w={520} h={443} eager className="ad-latch-flower" />
        <span className="ad-latch-glint"><i /></span>
      </span>
      <span className="ad-latch-names">
        <span lang="en" className="font-serif text-[clamp(24px,7vw,36px)] leading-tight wrap-anywhere italic">{short(inv.groomEn)} &amp; {short(inv.brideEn)}</span>
        <span lang="km" className="font-moul text-[clamp(18px,5.4vw,26px)] leading-loose wrap-anywhere">{short(inv.groomKm)} និង {short(inv.brideKm)}</span>
      </span>
      <Lily eager className="ad-latch-lily" />
      <Lily eager closed className="ad-latch-bud" />
      <span className="ad-latch-foot">
        <span className="ad-open-label"><span lang="km">ចុចដើម្បីបើក</span><span lang="en" className="font-serif">Tap to open</span></span>
      </span>
      {ready && <span className="ad-skip"><span lang="km">ចុចម្តងទៀតដើម្បីរំលង</span><span lang="en">Tap again to skip</span></span>}
    </span>
    </>
  );
}
