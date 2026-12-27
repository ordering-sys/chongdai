"use client";
/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */

import { useContext, useMemo } from "react";
import { useContent } from "@/lib/i18n";
import type { Invitation } from "@/lib/mock-data";
import { guestContent } from "@/modules/guest/content";
import { GuestPageContext } from "@/modules/guest/components/reveal";
import { RsvpForm } from "@/modules/guest/components/sheets/RsvpSheet";
import type { InvitedGuest } from "@/modules/guest/lib/greeting";
import { ART, initial, type Names } from "./palette";
import { Settle } from "./Settle";
import { Both, Heading } from "./text";

/** The couple's initials in gold on the envelope. */
function Monogram({ names: n }: { names: Names }) {
  return (
    <span aria-hidden className="sn-monogram">
      <span lang="km" className="font-moul">{initial(n.groomKm)} <i>&amp;</i> {initial(n.brideKm)}</span>
      <span lang="en" className="font-serif">{initial(n.groomEn)} <i>&amp;</i> {initial(n.brideEn)}</span>
    </span>
  );
}

/**
 * "The Midnight Letter": the reply form on ivory paper in an open navy envelope. The bottom bar
 * opens the same form in a sheet. Nothing about the envelope waits for a scroll: it is open and
 * ready to write on. Only when the reply has really been taken does the paper go in, the flap
 * come down and the sapphire seal it; the confirmation stays above it. A reply that could not be
 * sent leaves the paper, and every word on it, where it was.
 */
export function Reply({ invitation: inv, guest, names }: { invitation: Invitation; guest?: InvitedGuest; names: Names }) {
  const { demo, rsvpsOpen } = useContext(GuestPageContext);
  const c = useContent(guestContent);
  const mark = useMemo(() => <Monogram names={names} />, [names]);
  return (
    <div>
      <Heading id="sn-reply-title" km="ឆ្លើយតប" en="Your reply" />
      <Settle className="mt-2 text-center"><p className="sn-rise mx-auto max-w-[330px] text-[16.5px] text-balance text-[#DEE8FA]"><Both km="សូមជូនដំណឹងពីការចូលរួមរបស់លោកអ្នក" en="Please let us know if you can join us" /></p></Settle>
      <RsvpForm invitation={inv} demo={demo} rsvpsOpen={rsvpsOpen} guest={guest} inline idPrefix="sn-rsvp" onClose={() => {}}>
        {(title, body) => {
          // No title means the reply has just been taken.
          const sent = title === undefined;
          return (
            <div className="sn-envelope" data-sent={sent || undefined}>
              <span aria-hidden className="sn-flap"><img src={ART.envelope.open} width={760} height={334} alt="" loading="lazy" decoding="async" /></span>
              <div className="sn-paper-card">
                {title === c.rsvpClosedTitle && <p className="mb-3 text-[17px] font-semibold text-[#74501C]">{title}</p>}
                {body}
              </div>
              <span aria-hidden className="sn-pocket">
                <img src={ART.envelope.front} width={760} height={493} alt="" loading="lazy" decoding="async" />
                {sent && <img src={ART.envelope.shut} width={760} height={334} alt="" className="sn-flap-shut" />}
                {sent ? <img src={ART.jewel} width={320} height={368} alt="" className="sn-seal" /> : null}
                {mark}
              </span>
            </div>
          );
        }}
      </RsvpForm>
    </div>
  );
}
