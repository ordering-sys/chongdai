import { cn } from "@/lib/cn";
import { getTemplate, type Invitation, type Photo } from "@/lib/mock-data";
import { coverPhoto } from "@/modules/guest/components/sections";
import { First, Morning } from "./Hero";
import { coupleNames } from "./palette";
import "./scene.css";
import "./theme.css";

/** The first scene as it stands after the opening, held still, for previews (the pay screen, the editor's phone). */
export function GoldenLotusCoverCard({ invitation: inv, photos = [], className }: { invitation: Invitation; photos?: Photo[]; className?: string }) {
  return (
    <div className={cn("guest-one-lang relative h-full overflow-hidden bg-[#FBF6EE] [container-type:size]", className)}>
      <div className="gl-geo-card absolute inset-0 text-center text-[#2B2B2B]">
        <Morning />
        <First names={coupleNames(inv)} type={getTemplate(inv.templateId)?.eventType ?? "wedding"} date={inv.eventDate} venueKm={inv.venueNameKm || inv.venueNameEn} venueEn={inv.venueNameEn || inv.venueNameKm} photo={coverPhoto(inv, photos)?.url} alt="" eager={false} />
      </div>
    </div>
  );
}
