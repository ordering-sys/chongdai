"use client";

import { oneName } from "@/lib/event-names";
import { eventType } from "@/lib/event-types";
import { useContent } from "@/lib/i18n";
import { guestContent } from "@/modules/guest/content";
import type { Invitation, Template } from "@/lib/mock-data";
import type { InvitedGuest } from "@/modules/guest/lib/greeting";
import { useGuestDesign } from "@/modules/designs/guest-design";
import { CoverFocusRing } from "./CoverFocusRing";
import { CoverGreeting } from "./CoverGreeting";

/**
 * Basic plan's "tap to open" screen: still, no doors or motion (the opening animation is
 * Premium). The tap is the user gesture browsers need before music can start.
 */
export function PlainCover({ invitation: inv, template, guest, onOpen }: { invitation: Invitation; template: Template; guest?: InvitedGuest; onOpen: () => void }) {
  const c = useContent(guestContent);
  const { bg, fg, accent } = template.theme;
  const one = oneName(inv);
  const last = (s: string) => s.split(" ").at(-1) || s;
  // The design's own still artwork, if it has any (manifest `plainCover`).
  const { Frame, Content } = useGuestDesign().manifest.plainCover ?? {};

  return (
    <button
      type="button"
      onClick={onOpen}
      aria-label={c.open}
      // Its focus ring is CoverFocusRing, drawn over the artwork; the browser's own outline would be off screen.
      // unslop-anything-ignore focus-removed
      className="group/cover fixed inset-0 z-40 mx-auto flex max-w-[480px] cursor-pointer flex-col overflow-hidden items-center justify-center gap-3 p-8 text-center focus-visible:outline-hidden"
      style={{ background: bg, color: fg }}
    >
      {Frame ? <Frame accent={accent} /> : <span aria-hidden className="pointer-events-none absolute inset-4 rounded-card border" style={{ borderColor: accent }} />}
      {Content ? (
        <Content invitation={inv} template={template} guest={guest} />
      ) : (
        <>
          {guest && <CoverGreeting guest={guest} accent={accent} />}
          <span lang="km" className="font-moul text-base leading-[1.9]" style={{ color: accent }}>
            {eventType(template.eventType).headingKm}
          </span>
          <span lang="en" className="font-serif text-lg italic" style={{ color: accent }}>
            {eventType(template.eventType).headingEn}
          </span>
          <span lang="km" className="font-moul text-xl leading-[1.9]">
            {one ? one.km : <>{last(inv.groomKm)} &amp; {last(inv.brideKm)}</>}
          </span>
          <span lang="en" className="font-serif text-2xl italic">
            {one ? one.en : <>{last(inv.groomEn)} &amp; {last(inv.brideEn)}</>}
          </span>
          <span className="mt-5 flex min-h-11 items-center rounded-full border px-5 text-sm" style={{ borderColor: accent }}>
            <span lang="km">ចុចដើម្បីបើក</span><span className="lang-sep">&nbsp;·&nbsp;</span><span lang="en">Tap to open</span>
          </span>
        </>
      )}
      <CoverFocusRing accent={accent} />
    </button>
  );
}
