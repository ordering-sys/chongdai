import { VenueMap } from "@/components/ui/VenueMap";
import type { Invitation } from "@/lib/mock-data";
import { DirectionsLink } from "../islands";
import { hasMapPin } from "./helpers";

/** Read-only map (when pinned), venue name and address in both languages, and directions. */
export function VenueDetails({ invitation: inv, tone }: { invitation: Invitation; tone?: "light" | "navy" }) {
  return (
    <>
      {hasMapPin(inv) && (
        <VenueMap lat={inv.lat} lng={inv.lng} zoom={15} label={`ផែនទី · Map: ${inv.venueNameEn || inv.venueNameKm}`} className="h-45" />
      )}
      <div className="flex flex-col gap-0.5 px-5 py-4">
        <div lang="km" className="text-base font-bold">{inv.venueNameKm}</div>
        <div lang="en" className="text-sm">{inv.venueNameEn}</div>
        <div className="mt-1 text-[13px] text-muted">
          <span lang="km">{inv.venueAddressKm}</span>
          {inv.venueAddressKm && inv.venueAddressEn && <span className="lang-sep"> · </span>}
          <span lang="en">{inv.venueAddressEn}</span>
        </div>
        <DirectionsLink invitation={inv} tone={tone} />
      </div>
    </>
  );
}
