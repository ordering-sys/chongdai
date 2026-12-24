import { VenueMap } from "@/components/ui/VenueMap";
import { formatEnglishDate, formatKhmerDate, formatTime } from "@/lib/khmer";
import type { Invitation } from "@/lib/mock-data";
import { DirectionsLink } from "@/modules/guest/components/islands";
import { hasMapPin } from "@/modules/guest/components/sections";
import { ClockIcon, DirectionsIcon, PinIcon } from "./icons";
import { Lit } from "./Reveal";
import { Both, Heading } from "./text";

/**
 * The place and how to get there, on plain chalk with nothing of the courtyard in it. A
 * length of the bronze rail divides the words from the directions, which take the whole
 * width for one thumb. Without the host's pin there is no button and no map.
 */
export function Venue({ invitation: inv }: { invitation: Invitation }) {
  const name = inv.venueNameKm || inv.venueNameEn, address = inv.venueAddressKm || inv.venueAddressEn;
  return (
    <>
      <Heading id="ss-venue-title" km="ទីកន្លែង" en="The venue" />
      <Lit className="mt-5">
        <div className="ss-settle grid gap-y-4 text-[16.5px]">
          {(name || address) && (
            <div className="grid grid-cols-[24px_1fr] gap-x-3">
              <PinIcon size={23} className="mt-1.5 text-[#38483D]" />
              <div className="min-w-0 wrap-anywhere">
                {name && <p><Both name km={name} en={inv.venueNameEn || name} kmClass="text-[19px] font-bold" enClass="text-[25px]" /></p>}
                {address && <p className="mt-1"><Both km={address} en={inv.venueAddressEn || address} /></p>}
              </div>
            </div>
          )}
          {inv.eventDate && (
            <div className="grid grid-cols-[24px_1fr] gap-x-3">
              <ClockIcon size={23} className="mt-1 text-[#38483D]" />
              <div className="min-w-0">
                <p><Both km={formatKhmerDate(inv.eventDate)} en={formatEnglishDate(inv.eventDate)} /></p>
                {inv.startTime && <p><Both km={formatTime(inv.startTime, "km")} en={formatTime(inv.startTime, "en")} /></p>}
              </div>
            </div>
          )}
        </div>
        {hasMapPin(inv) && (
          <>
            <span aria-hidden className="ss-bar mt-8"><i /></span>
            <DirectionsLink invitation={inv} icon={<DirectionsIcon size={23} />} className="ss-btn mt-6 w-full" />
          </>
        )}
      </Lit>
      {hasMapPin(inv) && <div className="ss-map ss-marble mt-6"><VenueMap lat={inv.lat} lng={inv.lng} zoom={15} label={`ផែនទី · Map: ${inv.venueNameEn || inv.venueNameKm}`} className="h-64" /></div>}
    </>
  );
}
