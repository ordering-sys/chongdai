/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */
import { cn } from "@/lib/cn";
import { eventType } from "@/lib/event-types";
import { getTemplate, templates, type Invitation, type Template } from "@/lib/mock-data";
import { CoverGreeting } from "@/modules/guest/components/opening/CoverGreeting";
import type { InvitedGuest } from "@/modules/guest/lib/greeting";
import { PalmLetterIcon } from "./icons";
import { ART, themeVars } from "./palette";
import { Header, Names, Rod } from "./text";
import "./scene.css";

/** The closed letter on the veranda: woven head, one sprig, the heading and the names. Quite still. `tap`: with the words that open it. */
function Still({ invitation: inv, template, guest, tap }: { invitation: Invitation; template: Template; guest?: InvitedGuest; tap?: boolean }) {
  const type = eventType(template.eventType);
  return (
    <span className="rd-cover-letter">
      <Header />
      <span className="rd-cover-paper">
        <img src={ART.sprigSmall} width={440} height={344} alt="" className="rd-cover-sprig" />
        <span className="rd-cover-words">
          {guest && <CoverGreeting guest={guest} accent={template.theme.accent} />}
          <span className="rd-heading"><span lang="km" className="font-moul">{type.headingKm}</span><span lang="en" className="font-serif italic">{type.headingEn}</span></span>
          <Names invitation={inv} room="100cqw - 64px" />
          {tap && <span className="rd-btn rd-btn-full rd-cover-tap"><PalmLetterIcon size={24} /><span lang="km">ចុចដើម្បីបើក</span><span lang="en">Tap to open</span></span>}
        </span>
      </span>
      <Rod rail />
    </span>
  );
}

/** Basic's cover ground: the veranda's boards over the whole window, because the open letter is wider than the guest column on computers. */
export const RumduolCoverFrame = () => <span aria-hidden className="rd-cover-ground" />;

export function RumduolCoverContent({ invitation, template, guest }: { invitation: Invitation; template: Template; guest?: InvitedGuest }) {
  return <span className="rd-cover" style={themeVars(template.theme)}><Still invitation={invitation} template={template} guest={guest} tap /></span>;
}

/** The same screen in previews (the pay page, the picker). */
export function RumduolCoverCard({ invitation: inv, className }: { invitation: Invitation; className?: string }) {
  const template = getTemplate(inv.templateId) ?? templates[0];
  return <div className={cn("rd-cover-card guest-one-lang", className)} style={themeVars(template.theme)}><Still invitation={inv} template={template} /></div>;
}
