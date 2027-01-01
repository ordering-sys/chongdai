/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */
import { cn } from "@/lib/cn";
import { eventType } from "@/lib/event-types";
import { getTemplate, templates, type Invitation } from "@/lib/mock-data";
import { Leaf, Lock, Spray } from "./Leaf";
import { CLOTH, themeVars } from "./palette";
import { longNames, Names } from "./text";
import "./scene.css";
import "./opening.css";

/** The closed doors held still, for previews (the pay screen, the editor's phone). */
export function ShadowTheatreCoverCard({ invitation: inv, className }: { invitation: Invitation; className?: string }) {
  const template = getTemplate(inv.templateId) ?? templates[0], type = eventType(template.eventType);
  return (
    <div data-long={longNames(inv) || undefined} className={cn("st-gate st-gate-card guest-one-lang", className)} style={themeVars(template.theme)}>
      <img src={CLOTH.tall} alt="" className="st-card-cloth" />
      <span aria-hidden className="st-dusk" />
      <span aria-hidden className="st-flame" />
      <span aria-hidden className="st-wall"><i data-side="left" /><i data-side="right" /><b /></span>
      <span className="st-panel" data-side="left"><Leaf side="left" /></span>
      <span className="st-panel" data-side="right"><Leaf side="right" /></span>
      <Spray />
      <Lock />
      <span className="st-field">
        <span className="st-heading"><span lang="km" className="font-moul">{type.headingKm}</span><span lang="en" className="font-serif italic">{type.headingEn}</span></span>
        <Names invitation={inv} km={23} en={37} room="min(100cqw, var(--dw)) - 40px" />
      </span>
    </div>
  );
}
