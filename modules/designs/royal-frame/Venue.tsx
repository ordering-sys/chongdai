import { VenueMap } from "@/components/ui/VenueMap";
import { formatEnglishDate, formatKhmerDate, formatTime } from "@/lib/khmer";
import type { Invitation } from "@/lib/mock-data";
import { DirectionsLink } from "@/modules/guest/components/islands";
import { DirectionsIcon } from "./icons";
import { Settle } from "./Settle";
import { Both, Heading } from "./text";

/** The place and how to get there. The host's own address and map, never a drawn one; without the host's pin there is no map and no button. */
export function Venue({ invitation: inv, pin }: { invitation: Invitation; pin: boolean }) {
  const name = inv.venueNameKm || inv.venueNameEn, address = inv.venueAddressKm || inv.venueAddressEn;
  return (
    <div className={pin ? "rf-beside" : "mx-auto max-w-[440px]"}>
      <div className="text-center">
        <Heading id="rf-venue-title" km="ទីកន្លែង" en="Venue" />
        <Settle className="mt-5 wrap-anywhere text-balance">
          {name && <p className="rf-rise"><Both name km={name} en={inv.venueNameEn || name} kmClass="text-[20px] font-bold" enClass="text-[27px] leading-[1.3]" /></p>}
          {address && <p className="rf-rise mx-auto mt-3 max-w-[34ch] text-[16px]"><Both km={address} en={inv.venueAddressEn || address} kmClass="leading-[1.95]" enClass="leading-[1.65]" /></p>}
          {inv.eventDate && (
            <p className="rf-rise mt-3 text-[16px] text-[var(--rf-bg)] tabular-nums">
              <Both km={formatKhmerDate(inv.eventDate)} en={formatEnglishDate(inv.eventDate)} />
              {inv.startTime && <Both km={formatTime(inv.startTime, "km")} en={formatTime(inv.startTime, "en")} />}
            </p>
          )}
        </Settle>
        {pin && <Settle className="mt-7"><div className="rf-rise"><DirectionsLink invitation={inv} icon={<DirectionsIcon size={23} />} className="rf-btn rf-btn-full mx-auto w-fit" /></div></Settle>}
      </div>
      {pin && <Settle className="mt-9"><div className="rf-map rf-set"><VenueMap lat={inv.lat} lng={inv.lng} zoom={15} pin={{ fill: "#7A1F2B", ink: "#E3BE73" }} label={`ផែនទី · Map: ${inv.venueNameEn || inv.venueNameKm}`} className="h-64" /></div></Settle>}
    </div>
  );
}
