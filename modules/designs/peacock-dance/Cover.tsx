/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */
import { cn } from "@/lib/cn";
import { eventType } from "@/lib/event-types";
import { getTemplate, templates, type Invitation } from "@/lib/mock-data";
import { Leaf } from "./Leaf";
import { ART, themeVars } from "./palette";
import { longNames, Names } from "./text";
import "./scene.css";
import "./opening.css";

/** The closed doors held still, for previews (the pay screen, the editor's phone). */
export function PeacockDanceCoverCard({ invitation: inv, className }: { invitation: Invitation; className?: string }) {
  const template = getTemplate(inv.templateId) ?? templates[0], type = eventType(template.eventType);
  return (
    <div data-long={longNames(inv) || undefined} className={cn("pd-gate pd-gate-card guest-one-lang", className)} style={themeVars(template.theme)}>
      <span aria-hidden className="pd-wall"><i className="pd-wall-face" /><i className="pd-frame" /><i className="pd-step" /></span>
      <span className="pd-panel" data-side="left"><Leaf side="left" /></span>
      <span className="pd-panel" data-side="right"><Leaf side="right" /></span>
      <span aria-hidden className="pd-seam" />
      <img src={ART.spray} alt="" className="pd-gate-flower" />
      <span className="pd-lintel">
        <span className="pd-heading"><span lang="km" className="font-moul">{type.headingKm}</span><span lang="en" className="font-serif italic">{type.headingEn}</span></span>
        <Names invitation={inv} km={22} en={34} room="100cqw - 40px" />
      </span>
    </div>
  );
}
