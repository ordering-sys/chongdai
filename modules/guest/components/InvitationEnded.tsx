import Link from "next/link";
import { oneName } from "@/lib/event-names";
import { formatEnglishDate, formatKhmerDate } from "@/lib/khmer";
import type { EndedInvitation } from "@/lib/data/server";
import { GuestNotice, noticeButton } from "./GuestNotice";

/** Shown on a guest link after the invitation's online period (data retention). */
export function InvitationEnded({ invitation: inv }: { invitation: EndedInvitation }) {
  const one = oneName(inv);
  return (
    <GuestNotice
      before={
        <div className="mb-6">
          <p lang="km" className="text-[17px] leading-[1.8] font-bold">{one ? one.km : <>{inv.groomKm} &amp; {inv.brideKm}</>}</p>
          <p lang="en" className="font-serif text-[17px] italic">{one ? one.en : <>{inv.groomEn} &amp; {inv.brideEn}</>}</p>
          {inv.eventDate && (
            <p className="mt-2 text-muted">
              <span lang="km" className="block text-sm leading-[1.8]">{formatKhmerDate(inv.eventDate)}</span>
              <span lang="en" className="block text-xs">{formatEnglishDate(inv.eventDate)}</span>
            </p>
          )}
        </div>
      }
      km="លិខិតអញ្ជើញនេះបានបញ្ចប់ហើយ"
      en="This invitation has ended."
      bodyKm="សូមអរគុណដែលបានចូលរួមអបអរ។ ទំព័រនេះលែងបង្ហាញព័ត៌មានកម្មវិធីទៀតហើយ។"
      bodyEn={`Thank you for celebrating with ${one ? "us" : "the couple"}. This page no longer shows the event details.`}
      action={
        <Link href="/" className={noticeButton}>
          <span lang="km">ទៅទំព័រដើម</span>&nbsp;·&nbsp;<span lang="en">Go to Chongdai</span>
        </Link>
      }
    />
  );
}
