import { VenueMap } from "@/components/ui/VenueMap";
import { formatEnglishDate, formatKhmerDate, formatTime } from "@/lib/khmer";
import type { Invitation } from "@/lib/mock-data";
import { DirectionsLink } from "@/modules/guest/components/islands";
import { hasMapPin } from "@/modules/guest/components/sections";
import { ClockIcon, DirectionsIcon, PinIcon } from "./icons";
import { Settle } from "./Settle";
import { Both, Heading } from "./text";

/**
 * The place and how to get there, on plain pearl white with nothing of the dressing table in
 * it, so the drawn room is never taken for the real address. Without the host's pin there is
 * no button and no map.
 */
export function Venue({ invitation: inv }: { invitation: Invitation }) {
  const name = inv.venueNameKm || inv.venueNameEn, address = inv.venueAddressKm || inv.venueAddressEn;
  const pin = hasMapPin(inv);
  return (
    <div className={pin ? "ps-wide" : undefined}>
      <div>
        <Heading id="ps-venue-title" km="ទីកន្លែង" en="The venue" />
        <Settle className="mt-6">
          <div className="ps-rise grid gap-y-5 text-[17px]">
            {(name || address) && (
              <div className="grid grid-cols-[44px_1fr] items-start gap-x-4">
                <span className="ps-disc"><PinIcon size={24} /></span>
                <div className="min-w-0 wrap-anywhere">
                  {name && <p><Both name km={name} en={inv.venueNameEn || name} kmClass="text-[19.5px] font-bold" enClass="text-[27px] leading-[1.2]" /></p>}
                  {address && <p className="mt-1"><Both km={address} en={inv.venueAddressEn || address} kmClass="leading-[1.95]" enClass="leading-[1.65]" /></p>}
                </div>
              </div>
            )}
            {inv.eventDate && (
              <div className="grid grid-cols-[44px_1fr] items-start gap-x-4">
                <ClockIcon size={24} className="mt-1 justify-self-center text-[#67394e]" />
                <div className="min-w-0">
                  <p><Both km={formatKhmerDate(inv.eventDate)} en={formatEnglishDate(inv.eventDate)} /></p>
                  {inv.startTime && <p><Both km={formatTime(inv.startTime, "km")} en={formatTime(inv.startTime, "en")} /></p>}
                </div>
              </div>
            )}
          </div>
          {pin && <DirectionsLink invitation={inv} icon={<DirectionsIcon size={23} />} className="ps-btn mt-8 w-full" />}
        </Settle>
      </div>
      {pin && (
        <Settle className="mt-7">
          <div className="ps-map ps-rise"><VenueMap lat={inv.lat} lng={inv.lng} zoom={15} label={`ផែនទី · Map: ${inv.venueNameEn || inv.venueNameKm}`} className="h-64" /></div>
        </Settle>
      )}
    </div>
  );
}
