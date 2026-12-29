import type { EventType } from "@/lib/event-types";
import type { Invitation } from "@/lib/mock-data";
import { CoupleSides, GuestGreeting, InviteText } from "@/modules/guest/components/sections";
import type { InvitedGuest } from "@/modules/guest/lib/greeting";
import { Settle } from "./Settle";

/** The invitation itself, in the project's own wording: who it is for, the formal sentence, and the two families in the host's order. */
export function Letter({ invitation: inv, type, guest }: { invitation: Invitation; type: EventType; guest?: InvitedGuest }) {
  // Two very long names don't fit beside each other on a phone: they stand one above the other there.
  const long = [inv.groomKm, inv.groomEn, inv.brideKm, inv.brideEn].some((name) => name.split(/\s+/).some((word) => word.length > 12));
  return (
    <section aria-labelledby="rf-letter-title" className="rf-part rf-words">
      <Settle>
        <h2 id="rf-letter-title" className="rf-rise text-[var(--rf-bg)]">
          <span lang="km" className="block font-moul text-[20px] leading-[1.95]">សូមគោរពអញ្ជើញ</span>
          <span lang="en" className="block font-serif text-[27px] leading-[1.35] text-balance italic">With joy, we invite you</span>
        </h2>
        {guest && <div className="rf-rise rf-for"><GuestGreeting guest={guest} accent="#7A1F2B" /></div>}
      </Settle>
      <Settle className="mt-3"><div className="rf-rise"><InviteText eventType={type} /></div></Settle>
      <Settle className="mt-8"><div className="rf-rise rf-couple" data-long={long || undefined}><CoupleSides invitation={inv} accent="#8A6420" /></div></Settle>
    </section>
  );
}
