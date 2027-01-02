import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { GuestInvitation } from "@/modules/designs/guest-design";
import { GuestShell } from "@/modules/guest/components/GuestShell";
import { InvitationEnded } from "@/modules/guest/components/InvitationEnded";
import { guestNameEn, guestNameKm, type InvitedGuest } from "@/modules/guest/lib/greeting";
import { oneName } from "@/lib/event-names";
import { eventType } from "@/lib/event-types";
import { formatEnglishDate, formatKhmerDate, formatTime } from "@/lib/khmer";
import { PLANS, getTemplate, templates, type Invitation } from "@/lib/mock-data";
import { findInvitedGuest, findPublished } from "./published";

/**
 * Shared by /i/[slug] (the general link) and /i/[slug]/[code] (a guest's personal link,
 * Premium). An unknown or deleted code shows the general invitation, never an error.
 */

function titleFor(inv: Pick<Invitation, "templateId" | "groomKm" | "brideKm" | "groomEn" | "brideEn" | "mainNameKm" | "mainNameEn">) {
  const one = oneName(inv);
  if (one) return `${one.km} · ${one.en}`;
  const short = (s: string) => s.split(" ").at(-1) || s;
  return `${inv.groomKm} & ${inv.brideKm} · ${short(inv.groomEn)} & ${short(inv.brideEn)}`;
}

/**
 * The text under the title in a link preview (Telegram, Messenger): what the event is, who the
 * link is for, when and where. Khmer first, because chat apps cut long text at the end.
 */
function descriptionFor(inv: Invitation, guest?: InvitedGuest) {
  const { ceremonyKm, ceremonyEn } = eventType((getTemplate(inv.templateId) ?? templates[0]).eventType);
  const list = (...parts: string[]) => parts.map((p) => p.trim()).filter(Boolean);
  const km = list(
    `សូមគោរពអញ្ជើញ ${guest ? guestNameKm(guest) : "លោកអ្នក"} ចូលរួម${ceremonyKm}`,
    list(formatKhmerDate(inv.eventDate), formatTime(inv.startTime, "km")).join(" "),
    list(inv.venueNameKm, inv.venueAddressKm).join(" "),
  ).join(" · ");
  const en = list(
    `${guest ? `Dear ${guestNameEn(guest)}, you're` : "You're"} invited to our ${ceremonyEn}`,
    list(formatEnglishDate(inv.eventDate), formatTime(inv.startTime, "en")).join(", "),
    list(inv.venueNameEn, inv.venueAddressEn).join(", "),
  ).join(" · ");
  return `${km} — ${en}`;
}

const SITE = () => process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export async function invitationMetadata(slug: string, code?: string): Promise<Metadata> {
  const found = await findPublished(slug);
  // Private event pages shouldn't show up in search results.
  const robots = { index: false, follow: false };
  if (!found) return { title: { absolute: "Chongdai ចងដៃ" }, robots };
  if (found.ended) return { title: { absolute: titleFor(found.invitation) }, robots };
  const inv = found.invitation;
  const guest = code ? await findInvitedGuest(slug, code, found.demo) : undefined;
  const title = titleFor(inv);
  const description = descriptionFor(inv, guest);
  const path = code && guest ? `/i/${slug}/${code}` : `/i/${slug}`;
  return {
    title: { absolute: title },
    description,
    openGraph: { title, description, url: path, type: "website", siteName: "Chongdai ចងដៃ", locale: "km_KH" },
    twitter: { card: "summary_large_image", title, description },
    robots,
  };
}

export async function InvitationPageView({ slug, code }: { slug: string; code?: string }) {
  const found = await findPublished(slug);
  if (!found) notFound();
  if (found.ended) return <InvitationEnded invitation={found.invitation} />;
  const { invitation: inv } = found;
  const template = getTemplate(inv.templateId) ?? templates[0];
  const plan = PLANS[found.tier];
  const photos = found.photos.slice(0, plan.maxPhotos);
  // Personal links are a Premium feature; the database also only returns guests for Premium.
  const guest = code && plan.personalLinks ? await findInvitedGuest(slug, code, found.demo) : undefined;
  const url = `${SITE()}/i/${slug}`;

  return (
    <GuestShell
      invitation={inv}
      template={template}
      demo={found.demo}
      openingAnimation={plan.openingAnimation}
      rsvpsOpen={found.rsvpsOpen}
      guest={guest}
      guestCode={guest ? code : undefined}
    >
      <GuestInvitation invitation={inv} photos={photos} template={template} url={url} guest={guest} />
    </GuestShell>
  );
}
