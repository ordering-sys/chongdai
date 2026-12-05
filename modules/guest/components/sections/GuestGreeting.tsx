import { guestNameEn, guestNameKm, type InvitedGuest } from "@/modules/guest/lib/greeting";

/** Personal link (Premium): who this invitation is for, by title and name. */
export function GuestGreeting({ guest, accent }: { guest: InvitedGuest; accent: string }) {
  return (
    <div className="mx-auto mt-3 max-w-75 rounded-card px-4 py-3" style={{ background: `${accent}14` }}>
      <p lang="km" className="text-xs leading-[1.7] text-muted">សូមគោរពអញ្ជើញ</p>
      <p lang="km" className="font-moul text-base leading-[1.9]" style={{ color: accent }}>{guestNameKm(guest)}</p>
      <p lang="en" className="font-serif text-sm text-ink-soft italic">Dear {guestNameEn(guest)}</p>
    </div>
  );
}
