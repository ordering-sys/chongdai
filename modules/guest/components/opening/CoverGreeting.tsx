import { guestNameEn, guestNameKm } from "@/modules/guest/lib/greeting";
import type { InvitedGuest } from "@/modules/guest/lib/greeting";

/** "សូមគោរពអញ្ជើញ … / Dear …" on the cover of a personal link. */
export function CoverGreeting({ guest, accent }: { guest: InvitedGuest; accent: string }) {
  return (
    <span className="mb-2 flex flex-col items-center">
      <span lang="km" className="text-xs leading-[1.7] opacity-80">សូមគោរពអញ្ជើញ</span>
      <span lang="km" className="font-moul text-base leading-[1.9]" style={{ color: accent }}>{guestNameKm(guest)}</span>
      <span lang="en" className="font-serif text-sm italic opacity-90">Dear {guestNameEn(guest)}</span>
    </span>
  );
}
