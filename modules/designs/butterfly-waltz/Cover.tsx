/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */
import { cn } from "@/lib/cn";
import { eventType } from "@/lib/event-types";
import { getTemplate, templates, type Invitation } from "@/lib/mock-data";
import { Label, Leaf, Lock } from "./Leaf";
import { ART, MEADOW, themeVars } from "./palette";
import { longNames } from "./text";
import "./scene.css";
import "./opening.css";

/** The closed doors held still, for previews (the pay screen, the editor's phone). */
export function ButterflyWaltzCoverCard({ invitation: inv, className }: { invitation: Invitation; className?: string }) {
  const template = getTemplate(inv.templateId) ?? templates[0], type = eventType(template.eventType);
  return (
    <div data-long={longNames(inv) || undefined} className={cn("bw-gate bw-gate-card guest-one-lang", className)} style={themeVars(template.theme)}>
      <img src={MEADOW.morning.tall} alt="" className="bw-card-sky" />
      <span className="bw-panel" data-side="left"><Leaf side="left" /></span>
      <span className="bw-panel" data-side="right"><Leaf side="right" /></span>
      <span className="bw-title"><span className="bw-heading"><span lang="km" className="font-moul">{type.headingKm}</span><span lang="en" className="font-serif italic">{type.headingEn}</span></span></span>
      <span aria-hidden className="bw-heart"><img src={ART.heart} alt="" /></span>
      <Lock />
      <Label />
    </div>
  );
}
