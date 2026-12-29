/* eslint-disable @next/next/no-img-element -- static design art and the host's photo, sized by CSS */
import { cn } from "@/lib/cn";
import { eventType } from "@/lib/event-types";
import { getTemplate, templates, type Invitation, type Photo } from "@/lib/mock-data";
import { coverPhoto } from "@/modules/guest/components/sections";
import { ART, themeVars } from "./palette";
import { Names } from "./text";
import "./scene.css";

/** The first scene held still, for previews (the pay screen, the editor's phone): the couple in the oval trellis over the painted boards with their names. */
export function JadeCoverCard({ invitation: inv, photos = [], className }: { invitation: Invitation; photos?: Photo[]; className?: string }) {
  const template = getTemplate(inv.templateId) ?? templates[0], type = eventType(template.eventType), photo = coverPhoto(inv, photos);
  return (
    <div className={cn("jg-boards jg-card guest-one-lang relative flex h-full flex-col overflow-hidden", className)} style={themeVars(template.theme)}>
      <div className="jg-view">
        <div className="jg-view-photo"><div className={cn("jg-fill", !photo && "jg-boards")}>{photo ? <img src={photo.url} alt="" className="jg-cover-photo" /> : <img src={ART.bloom} width={640} height={523} alt="" className="jg-view-bloom" />}</div></div>
        <div aria-hidden className="jg-view-frame"><img src={ART.trellis} width={960} height={1120} alt="" /></div>
      </div>
      <div className="jg-hero-words jg-card-words">
        <span lang="km" className="block font-moul text-[max(12px,4.2cqw)] leading-[1.9] text-[var(--jg-gold)]">{type.headingKm}</span>
        <span lang="en" className="block font-serif text-[max(13px,5cqw)] leading-[1.5] text-[var(--jg-gold)] italic">{type.headingEn}</span>
        <Names invitation={inv} stack room="100cqw - 48px" km={30} en={46} className="jg-foil" />
      </div>
    </div>
  );
}
