"use client";

import { motion, type Transition } from "motion/react";
import { EASE } from "@/components/motion/Motion";
import { cn } from "@/lib/cn";
import { oneName } from "@/lib/event-names";
import { eventType } from "@/lib/event-types";
import { useContent } from "@/lib/i18n";
import type { Invitation, Template } from "@/lib/mock-data";
import { useGuestDesign } from "@/modules/designs/guest-design";
import type { DoorSide } from "@/modules/designs/types";
import { guestContent } from "@/modules/guest/content";
import type { InvitedGuest } from "@/modules/guest/lib/greeting";
import { CoverFocusRing } from "./CoverFocusRing";
import { CoverGreeting } from "./CoverGreeting";

/** The shared ruled line on each door; a design can replace it with `doors.Panel`. */
function DefaultPanel({ side, accent }: { side: DoorSide; accent: string }) {
  return (
    <span
      className={cn("absolute inset-y-4 border", side === "left" ? "right-2 left-4 rounded-l-card" : "right-4 left-2 rounded-r-card")}
      style={{ borderColor: accent }}
    />
  );
}

/**
 * Premium's opening: two doors that slide (or swing) apart on tap, with the couple's
 * initials on a seal. Each design can restyle them in its manifest's `doors`.
 * The tap is the user gesture browsers need before music can start.
 */
export function Doors({ invitation: inv, template, guest, opening, onOpen }: { invitation: Invitation; template: Template; guest?: InvitedGuest; opening: boolean; onOpen: () => void }) {
  const c = useContent(guestContent);
  const { theme } = template;
  const { bg, fg, accent } = theme;
  const spec = useGuestDesign().manifest.doors ?? {};
  const Panel = spec.Panel ?? DefaultPanel;
  const Overlay = spec.Overlay;
  const hinged = spec.hinged ?? false;
  const seal: ReturnType<NonNullable<typeof spec.seal>> = spec.seal?.(theme) ?? { background: accent, borderColor: "var(--color-gold-light)", ink: bg };
  const one = oneName(inv);
  const initial = (s: string) => (s.split(" ").at(-1) || s).charAt(0).toUpperCase();
  const swing = (side: DoorSide) =>
    hinged
      ? opening
        ? // Unlatch: a small give, then a heavy swing that carries the doors past the viewer.
          { rotateY: side === "left" ? [0, -5, -96] : [0, 5, 96], scale: [1, 1, 1.06], opacity: [1, 1, 0] }
        : { rotateY: 0, scale: 1, opacity: 1 } : { x: opening ? (side === "left" ? "-100%" : "100%") : "0%" };
  const delay = spec.opening?.start ?? 0.25;
  const duration = (spec.opening?.end ?? 2.25) - delay;
  const transition = hinged ? {
    duration, delay, times: [0, 0.16, 1],
    ease: [[0.3, 0, 0.5, 1], [0.6, 0, 0.3, 1]] as Transition["ease"],
    opacity: { duration, delay, times: [0, 0.78, 1] },
  } satisfies Transition : spec.opening ? {
    duration, delay, ease: [0.55, 0, 0.24, 1],
  } satisfies Transition : { duration: 1, ease: [0.7, 0, 0.3, 1] } as const;

  return (
    <button
      type="button"
      onClick={onOpen}
      disabled={opening}
      aria-label={c.open}
      // Its focus ring is CoverFocusRing, drawn over the doors; the browser's own outline would be off screen.
      // unslop-anything-ignore focus-removed
      className={cn("group/cover fixed inset-0 z-40 mx-auto block max-w-[480px] cursor-pointer overflow-hidden focus-visible:outline-hidden", hinged && "[perspective:1400px]")}
    >
      {(["left", "right"] as const).map((side) => (
        <motion.span
          key={side}
          className={cn("absolute inset-y-0 w-1/2", side === "left" ? "left-0 border-r" : "right-0 border-l", hinged && (side === "left" ? "origin-left" : "origin-right"))}
          // preserve-3d: a hinged door's panel can draw a door edge turned at 90° (its thickness).
          style={{ background: spec.panelBg?.(side, theme) ?? bg, borderColor: accent, transformStyle: hinged ? "preserve-3d" : undefined }}
          initial={false}
          animate={swing(side)}
          transition={transition}
        >
          <Panel side={side} accent={accent} opening={opening} />
        </motion.span>
      ))}
      {Overlay && <Overlay opening={opening} />}
      {spec.Content ? <spec.Content invitation={inv} template={template} guest={guest} opening={opening} /> : <motion.span
        className="absolute inset-0 flex flex-col items-center justify-center gap-2.5 text-center"
        style={{ color: fg }}
        // No entrance: the server-rendered doors must be readable before JavaScript loads.
        initial={false}
        animate={opening ? (hinged ? { opacity: 0, scale: 1.25, y: -20 } : { opacity: 0, scale: 0.6 }) : { opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.4, ease: EASE }}
      >
        {guest && <CoverGreeting guest={guest} accent={accent} />}
        <span lang="km" className="font-moul text-base leading-[1.9]" style={{ color: accent }}>
          {eventType(template.eventType).headingKm}
        </span>
        <span lang="en" className="font-serif text-lg italic" style={{ color: accent }}>
          {eventType(template.eventType).headingEn}
        </span>
        <span className="flex size-24 items-center justify-center rounded-full border-4" style={{ background: seal.background, borderColor: seal.borderColor, boxShadow: seal.shadow }}>
          <span lang="en" className="lang-both font-serif text-[30px] italic" style={{ color: seal.ink }}>
            {one ? initial(one.en) : <>{initial(inv.groomEn)}&amp;{initial(inv.brideEn)}</>}
          </span>
        </span>
        <span lang="km" className="font-moul text-xl leading-[1.9]">
          {one ? one.km : <>{inv.groomKm.split(" ").at(-1)} &amp; {inv.brideKm.split(" ").at(-1)}</>}
        </span>
        <span lang="en" className="font-serif text-2xl italic">
          {one ? one.en : <>{inv.groomEn.split(" ").at(-1)} &amp; {inv.brideEn.split(" ").at(-1)}</>}
        </span>
        <span className="mt-[18px] rounded-full border px-[18px] py-2 text-sm" style={{ borderColor: accent }}>
          <span lang="km">ចុចដើម្បីបើក</span><span className="lang-sep"> · </span><span lang="en">Tap to open</span>
        </span>
      </motion.span>}
      <CoverFocusRing accent={accent} />
    </button>
  );
}
