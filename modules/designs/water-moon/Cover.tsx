/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */
import { cn } from "@/lib/cn";
import { eventType } from "@/lib/event-types";
import { getTemplate, templates, type Invitation } from "@/lib/mock-data";
import { Leaf, Lock, Sill } from "./Leaf";
import { RIVER, themeVars } from "./palette";
import { longNames, Names } from "./text";
import "./scene.css";
import "./opening.css";

/** The closed doors held still, for previews (the pay screen, the editor's phone). */
export function WaterMoonCoverCard({ invitation: inv, className }: { invitation: Invitation; className?: string }) {
  const template = getTemplate(inv.templateId) ?? templates[0], type = eventType(template.eventType);
  return (
    <div data-long={longNames(inv) || undefined} className={cn("wm-gate wm-gate-card guest-one-lang", className)} style={themeVars(template.theme)}>
      <img src={RIVER.river.tall} alt="" className="wm-card-river" />
      <span aria-hidden className="wm-dusk" />
      <span aria-hidden className="wm-wall"><i data-side="left" /><i data-side="right" /><b /></span>
      <span className="wm-panel" data-side="left"><Leaf side="left" /></span>
      <span className="wm-panel" data-side="right"><Leaf side="right" /></span>
      <Sill />
      <Lock />
      <span className="wm-field">
        <span className="wm-heading"><span lang="km" className="font-moul">{type.headingKm}</span><span lang="en" className="font-serif italic">{type.headingEn}</span></span>
        <Names invitation={inv} km={23} en={37} room="min(100cqw, var(--dw)) - 40px" />
      </span>
    </div>
  );
}
