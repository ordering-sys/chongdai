/* eslint-disable @next/next/no-img-element -- static design art and the host's photo, sized by CSS */
import { cn } from "@/lib/cn";
import { eventType } from "@/lib/event-types";
import { getTemplate, templates, type Invitation, type Photo } from "@/lib/mock-data";
import { coverPhoto } from "@/modules/guest/components/sections";
import { ART, frostStill, themeVars } from "./palette";
import { Names } from "./text";
import "./scene.css";
import "./opening.css";

/** The closed doors held still, for previews (the pay screen, the editor's phone): the couple behind the frosted pane. */
export function FirstSnowCoverCard({ invitation: inv, photos = [], className }: { invitation: Invitation; photos?: Photo[]; className?: string }) {
  const template = getTemplate(inv.templateId) ?? templates[0], type = eventType(template.eventType), photo = coverPhoto(inv, photos);
  return (
    <div className={cn("fs-gate fs-gate-card guest-one-lang", className)} style={themeVars(template.theme)}>
      <span aria-hidden className="fs-front"><picture className="fs-land"><img src={ART.day.tall} alt="" /></picture><span className="fs-cabin"><i className="fs-eave" /><i className="fs-step" /></span><span className="fs-jamb" /></span>
      <span aria-hidden className="fs-doorway" data-empty={photo ? undefined : ""}>{photo && <img src={photo.url} alt="" className="fs-behind" />}<span className="fs-lamp"><img src={ART.amaryllis} alt="" /></span></span>
      <span aria-hidden className="fs-doors">
        <span className="fs-leaf" data-side="left"><span className="fs-glass" style={{ backgroundImage: `url(${frostStill("w")})` }} /><img src={ART.leafWide} alt="" className="fs-leaf-wood" /><span className="fs-latch"><img src={ART.plate} alt="" /><img src={ART.latch} alt="" className="fs-lever" /></span></span>
        <span className="fs-leaf" data-side="right"><span className="fs-glass" style={{ backgroundImage: `url(${frostStill("c")})` }} /><img src={ART.leafSlim} alt="" className="fs-leaf-wood" /></span>
      </span>
      <span className="fs-lintel">
        <span className="fs-heading"><span lang="km" className="font-moul">{type.headingKm}</span><span lang="en" className="font-serif italic">{type.headingEn}</span></span>
        <Names invitation={inv} km={21} en={32} room="100cqw - 40px" />
      </span>
    </div>
  );
}
