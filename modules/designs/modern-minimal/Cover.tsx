/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */
import { cn } from "@/lib/cn";
import { eventType } from "@/lib/event-types";
import { getTemplate, templates, type Invitation, type Template } from "@/lib/mock-data";
import { CoverGreeting } from "@/modules/guest/components/opening/CoverGreeting";
import type { InvitedGuest } from "@/modules/guest/lib/greeting";
import { ART, dayParts, themeVars } from "./palette";
import { Names } from "./Names";
import { BigDay } from "./text";
import "./scene.css";

/** The still first screen: the wedding day, the names and one jasmine sprig in window light. `tap`: with the words that open it. */
function Still({ invitation: inv, template, guest, tap }: { invitation: Invitation; template: Template; guest?: InvitedGuest; tap?: boolean }) {
  const type = eventType(template.eventType), parts = dayParts(inv.eventDate);
  return (
    <span className="jm-cover-in">
      <span className="jm-cover-words">
        {guest && <CoverGreeting guest={guest} accent={template.theme.accent} />}
        <span lang="km" className="block text-[17px] leading-[1.8] font-semibold text-[var(--jm-accent)]">{type.headingKm}</span>
        <span lang="en" className="block font-serif text-[21px] leading-[1.4] text-[var(--jm-accent)] italic">{type.headingEn}</span>
        {parts && <BigDay parts={parts} />}
        <Names invitation={inv} />
      </span>
      <img src={ART.sprig} width={1100} height={757} alt="" className="jm-cover-sprig" />
      {tap && <span className="jm-btn jm-btn-full jm-cover-tap"><span lang="km">ចុចដើម្បីបើក</span><span lang="en">Tap to open</span></span>}
    </span>
  );
}

/** Basic's cover ground: white paper in window light, as wide as the guest column. */
export function JasmineCoverFrame() {
  return <span aria-hidden className="jm-cover jm-cover-fixed"><img src={ART.sunlight} width={700} height={900} alt="" className="jm-cover-light" /></span>;
}

export function JasmineCoverContent({ invitation, template, guest }: { invitation: Invitation; template: Template; guest?: InvitedGuest }) {
  return <span className="jm-cover-fixed" style={themeVars(template.theme)}><Still invitation={invitation} template={template} guest={guest} tap /></span>;
}

/** The same screen in previews (the pay page, the picker). */
export function JasmineCoverCard({ invitation: inv, className }: { invitation: Invitation; className?: string }) {
  const template = getTemplate(inv.templateId) ?? templates[0];
  return (
    <div className={cn("jm-cover guest-one-lang relative h-full overflow-hidden", className)} style={themeVars(template.theme)}>
      <img src={ART.sunlight} width={700} height={900} alt="" className="jm-cover-light" />
      <Still invitation={inv} template={template} />
    </div>
  );
}
