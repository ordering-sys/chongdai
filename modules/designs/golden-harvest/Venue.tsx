import { VenueMap } from "@/components/ui/VenueMap";
import { formatEnglishDate, formatKhmerDate, formatTime } from "@/lib/khmer";
import type { Invitation } from "@/lib/mock-data";
import { DirectionsLink } from "@/modules/guest/components/islands";
import { ClockIcon, DirectionsIcon, PinIcon } from "./icons";
import { Settle } from "./Settle";
import { Both, Heading } from "./text";

/**
 * The place and how to get there, in the late light, on plain paper with nothing of the field
 * in it, so the drawn one is never taken for the real address. Without the host's pin there is no button
 * and no map.
 */
export function Venue({ invitation: inv, pin }: { invitation: Invitation; pin: boolean }) {
  const name = inv.venueNameKm || inv.venueNameEn, address = inv.venueAddressKm || inv.venueAddressEn;
  return (
    <div className={pin ? "gh-wide" : "mx-auto max-w-[440px]"}>
      <div>
        <Heading id="gh-venue-title" km="ទីកន្លែង" en="The venue" />
        <Settle className="mt-6">
          <div className="grid gap-y-5 text-[17px]">
            {(name || address) && (
              <div data-from="left" className="gh-rise grid grid-cols-[48px_1fr] items-start gap-x-4">
                <span className="gh-pin"><PinIcon size={24} /></span>
                <div className="min-w-0 wrap-anywhere">
                  {name && <p><Both name km={name} en={inv.venueNameEn || name} kmClass="text-[19.5px] font-bold" enClass="text-[28px] leading-[1.2]" /></p>}
                  {address && <p className="mt-1"><Both km={address} en={inv.venueAddressEn || address} kmClass="leading-[1.95]" enClass="leading-[1.65]" /></p>}
                </div>
              </div>
            )}
            {inv.eventDate && (
              <div data-from="left" className="gh-rise grid grid-cols-[48px_1fr] items-start gap-x-4">
                <ClockIcon size={24} className="mt-1 justify-self-center text-[#875410]" />
                <div className="min-w-0">
                  <p><Both km={formatKhmerDate(inv.eventDate)} en={formatEnglishDate(inv.eventDate)} /></p>
                  {inv.startTime && <p><Both km={formatTime(inv.startTime, "km")} en={formatTime(inv.startTime, "en")} /></p>}
                </div>
              </div>
            )}
          </div>
          {pin && <div className="gh-rise mt-8"><DirectionsLink invitation={inv} icon={<DirectionsIcon size={23} />} className="gh-btn gh-btn-ink w-full" /></div>}
        </Settle>
      </div>
      {pin && (
        <Settle className="mt-7">
          <div data-from="right" className="gh-map gh-set"><VenueMap lat={inv.lat} lng={inv.lng} zoom={15} label={`ផែនទី · Map: ${inv.venueNameEn || inv.venueNameKm}`} className="h-64" /></div>
        </Settle>
      )}
    </div>
  );
}
