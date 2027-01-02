/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */
import type { ReactNode } from "react";
import { eventType } from "@/lib/event-types";
import { formatEnglishDate, formatKhmerDate } from "@/lib/khmer";
import type { Invitation, Template } from "@/lib/mock-data";
import { RailsIcon } from "./icons";
import { ART } from "./palette";
import { Names } from "./text";

/** One sliding carriage door: mahogany round a pane of glass with the misty morning behind it. */
export function Door({ side, opening }: { side: "left" | "right"; opening?: boolean }) {
  return (
    <span aria-hidden className="lx-door" data-side={side} data-opening={opening || undefined}>
      <img src={ART.glass} alt="" className="lx-door-glass" />
      <img src={ART.door[side]} alt="" className="lx-door-wood" fetchPriority="high" />
    </span>
  );
}

/** The pocket watch on its chain. Its face is abstract on purpose: no hour of the wedding can be read from it. */
export function Watch() {
  return (
    <span aria-hidden className="lx-watch">
      <span className="lx-chain" />
      <span className="lx-watch-case">
        <img src={ART.watch} width={360} height={443} alt="" />
        <i className="lx-hand lx-hand-h"><img src={ART.hour} alt="" /></i>
        <i className="lx-hand lx-hand-m"><img src={ART.minute} alt="" /></i>
        <i className="lx-hand lx-hand-s" />
      </span>
    </span>
  );
}

/**
 * The couple's ticket, upright, in its brass clip: the occasion, the names in two lines, the wedding's own date
 * in a band, and how to open it. Its right edge is a margin to tear off, where the conductor's punch goes through.
 */
export function Ticket({ invitation: inv, template, greeting, under, over }: { invitation: Invitation; template: Template; greeting?: ReactNode; /** The punch's jaw behind the ticket. */ under?: ReactNode; /** The conductor's hand before it. */ over?: ReactNode }) {
  const type = eventType(template.eventType);
  return (
    <span className="lx-pass">
      {under}
      <span className="lx-pass-slip">
      <span className="lx-pass-stock">
        <span className="lx-pass-face">
          <span className="lx-heading">
            <span lang="km" className="font-moul">{type.headingKm}</span>
            <span lang="en" className="font-serif">{type.headingEn}</span>
          </span>
          <Names invitation={inv} km={33} en={50} room="min(100vw, var(--dw)) * 0.52" />
          <span aria-hidden className="lx-emblem"><RailsIcon size={44} /></span>
          {inv.eventDate && (
            <span className="lx-band">
              <span lang="km">{formatKhmerDate(inv.eventDate)}</span>
              <span lang="en" className="font-serif">{formatEnglishDate(inv.eventDate)}</span>
            </span>
          )}
          {greeting}
          <span className="lx-ask"><span lang="km">ចុចដើម្បីបើក</span><span lang="en">Tap to open</span></span>
        </span>
        <span aria-hidden className="lx-margin"><i /></span>
      </span>
      <img src={ART.clip} width={300} height={270} alt="" className="lx-clip" />
      </span>
      {over}
    </span>
  );
}
