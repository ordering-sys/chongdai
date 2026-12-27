import { cn } from "@/lib/cn";
import { getTemplate, type Invitation, type Photo } from "@/lib/mock-data";
import { coverPhoto } from "@/modules/guest/components/sections";
import { Corners, First } from "./Hero";
import { Palace } from "./Palace";
import { coupleNames } from "./palette";
import "./scene.css";
import "./theme.css";

/** The first scene as it stands after the opening, held still, for previews (the pay screen, the editor's phone). */
export function SapphireNightCoverCard({ invitation: inv, photos = [], className }: { invitation: Invitation; photos?: Photo[]; className?: string }) {
  return (
    <div className={cn("guest-one-lang relative h-full overflow-hidden bg-[#0A1730] [container-type:size]", className)}>
      <div className="sn-geo-card absolute inset-0 text-center text-[#F6EBD0]">
        <div aria-hidden className="sn-palace absolute! inset-0"><Palace /></div>
        <First names={coupleNames(inv)} type={getTemplate(inv.templateId)?.eventType ?? "engagement"} date={inv.eventDate} venueKm={inv.venueNameKm || inv.venueNameEn} venueEn={inv.venueNameEn || inv.venueNameKm} photo={coverPhoto(inv, photos)?.url} alt="" eager={false} />
        <Corners />
      </div>
    </div>
  );
}
