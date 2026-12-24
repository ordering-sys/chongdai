/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */
import { cn } from "@/lib/cn";
import { eventType, type EventType } from "@/lib/event-types";
import { formatEnglishDate, formatKhmerDate } from "@/lib/khmer";
import type { Invitation } from "@/lib/mock-data";
import { guestNameEn, guestNameKm, type InvitedGuest } from "@/modules/guest/lib/greeting";
import type { DoorSide } from "../types";
import { serif } from "./fonts";
import { OpenIcon } from "./icons";
import { ART, coupleNames, fitWord, type Names } from "./palette";
import { KmWords } from "./text";
import "./scene.css";
import "./theme.css";

/**
 * One marble wall, with its half of the pull. It is the doors' own panel, so it moves as
 * a rigid slab; only its shadow and its thickness are drawn as it goes. The picture is one
 * slab across both walls (scene.css), which is why the vein is unbroken when they meet.
 */
export function Wall({ side, opening = false, lazy = false }: { side: DoorSide; opening?: boolean; lazy?: boolean }) {
  const loading = lazy ? "lazy" : "eager";
  return (
    <span aria-hidden data-side={side} data-opening={opening || undefined} className="ss-wall">
      <span className="ss-wall-cast" />
      <span className="ss-wall-edge" />
      <span className="ss-wall-face"><img src={ART.slab.src} srcSet={ART.slab.srcSet} sizes="(min-width: 480px) 520px, 110vw" alt="" loading={loading} fetchPriority={lazy ? undefined : "high"} /></span>
      <span className="ss-pull">
        <img src={ART.pullShadow} alt="" loading={loading} className="ss-pull-shadow" />
        <img src={ART.pull} alt="" loading={loading} />
        <span className="ss-glint" />
      </span>
    </span>
  );
}

/** The same wall on the doors, which are a box of their own and not part of the page (`.ss-geo-doors`). */
export function DoorWall({ side, opening }: { side: DoorSide; opening: boolean }) {
  return <span className="ss-geo-doors contents"><Wall side={side} opening={opening} /></span>;
}

/** What the walls slide into at both edges. Drawn over them while they move, and again by the courtyard behind, so it is always there. */
export function Jambs() {
  return <span aria-hidden className="contents"><span data-side="left" className="ss-jamb" /><span data-side="right" className="ss-jamb" /></span>;
}

/** The bronze track the walls stand on, and the stone step before it. */
export function Threshold() {
  return <span aria-hidden className="contents"><span className="ss-step" /><span className="ss-track" /></span>;
}

/** Over the walls as they open: the jambs, and the line of daylight along the seam. */
export function WallsOverlay({ opening }: { opening: boolean }) {
  return (
    <span aria-hidden className="ss-geo-doors absolute inset-0 block">
      <span data-opening={opening || undefined} className="ss-daylight" />
      <Jambs />
    </span>
  );
}

/** The couple's given names, whole, one line per language; long ones take a second line before they get small. `room`: the width one word may take. */
export function Couple({ names, size, sizeEn, room, floor = 20 }: { names: Names; size: string; sizeEn: string; room: string; floor?: number }) {
  // The "&" stays with the second name, so it counts as part of that word.
  const amp = <span className={cn(serif.className, "mx-[0.18em] text-[0.82em]")}>&amp;</span>;
  return (
    <>
      <span lang="km" className="block font-moul leading-[1.8] text-balance wrap-anywhere" style={{ fontSize: fitWord(size, `${names.groomKm} &-${names.brideKm}`, room, floor - 3, 0.55) }}>
        <KmWords className="font-moul">{names.groomKm}</KmWords><span className="inline-block max-w-full font-moul">{amp}{names.brideKm}</span>
      </span>
      <span lang="en" className={cn(serif.className, "block leading-[1.2] text-balance wrap-anywhere")} style={{ fontSize: fitWord(sizeEn, `${names.groomEn} &-${names.brideEn}`, room, floor, 0.58) }}>
        {names.groomEn}<span className="inline-block max-w-full">{amp}{names.brideEn}</span>
      </span>
    </>
  );
}

/** The event's title, at the size the first screen has room for. */
export function EventTitle({ type }: { type: EventType }) {
  const t = eventType(type);
  return (
    <>
      <span lang="km" className="ss-size-title block font-moul leading-[1.9] text-balance">{t.headingKm}</span>
      <span lang="en" className={cn(serif.className, "ss-size-title-en block leading-[1.6] text-balance")}>{t.headingEn}</span>
    </>
  );
}

/** The date in both languages, at the first screen's size. */
export function FirstDate({ date }: { date: string }) {
  if (!date) return null;
  return (
    <>
      <span lang="km" className="ss-size-text block leading-[1.8] text-balance">{formatKhmerDate(date)}</span>
      <span lang="en" className={cn(serif.className, "ss-size-text-en block leading-[1.45] text-balance")}>{formatEnglishDate(date)}</span>
    </>
  );
}

/** On a personal link, the guest's own name; otherwise a general word of invitation. */
function Greeting({ guest }: { guest?: InvitedGuest }) {
  if (!guest) {
    return (
      <>
        <span lang="km" className="ss-size-guest block font-semibold leading-[1.8]">សូមគោរពអញ្ជើញ</span>
        <span lang="en" className={cn(serif.className, "ss-size-guest-en block leading-[1.35]")}>You are warmly invited</span>
      </>
    );
  }
  return (
    <>
      <span lang="km" className="ss-size-text block leading-[1.75]">សូមគោរពអញ្ជើញ</span>
      <span lang="km" className="ss-size-guest block font-moul leading-[1.85] text-balance wrap-anywhere"><KmWords className="font-moul">{guestNameKm(guest)}</KmWords></span>
      <span lang="en" className={cn(serif.className, "ss-size-guest-en block leading-[1.35] text-balance wrap-anywhere")}>Dear {guestNameEn(guest)}</span>
    </>
  );
}

/**
 * The words on the closed walls: the event and the couple's names in the top quarter,
 * then, under the pull, the date, the greeting and what to do. They belong to neither
 * wall, so no name is ever split: they leave as whole lines before the walls move.
 */
export function WallWords({ invitation: inv, type, guest }: { invitation: Invitation; type: EventType; guest?: InvitedGuest }) {
  return (
    <span aria-hidden className="ss-carved contents">
      <span className="ss-carved ss-head">
        <EventTitle type={type} />
        <span className="mt-[calc(var(--ph)*0.006)] block w-full">
          <Couple names={coupleNames(inv)} size="min(var(--pw) * 0.086, var(--ph) * 0.037)" sizeEn="min(var(--pw) * 0.104, var(--ph) * 0.047)" room="var(--pw) - 60px" />
        </span>
      </span>
      <span className="ss-carved ss-low">
        <span className="ss-low-in">
          {inv.eventDate && <span className="block"><FirstDate date={inv.eventDate} /></span>}
          <span className="block w-full"><Greeting guest={guest} /></span>
          <span className="ss-btn ss-tap [text-shadow:none]">
            <OpenIcon size={22} />
            <span lang="km" className="leading-[1.75]">ចុចដើម្បីបើក</span>
            <span lang="en">Tap to open</span>
          </span>
        </span>
      </span>
    </span>
  );
}

/** The closed walls held still: preview cards (`card`, always in both languages) and the Basic plan's opening. */
export function ClosedWalls({ invitation: inv, type, guest, card = false }: { invitation: Invitation; type: EventType; guest?: InvitedGuest; card?: boolean }) {
  return (
    <span className={cn("ss-geo absolute inset-0 block overflow-hidden bg-[#b9ae9d] text-[#282723] [container-type:size]", card && "ss-geo-card")}>
      <Threshold />
      <span className="absolute inset-y-0 left-0 block w-1/2"><Wall side="left" lazy={card} /></span>
      <span className="absolute inset-y-0 right-0 block w-1/2"><Wall side="right" lazy={card} /></span>
      <Jambs />
      <WallWords invitation={inv} type={type} guest={guest} />
    </span>
  );
}
