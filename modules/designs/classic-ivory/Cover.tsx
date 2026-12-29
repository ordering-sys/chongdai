import { cn } from "@/lib/cn";
import { eventType } from "@/lib/event-types";
import { getTemplate, templates, type Invitation, type Template } from "@/lib/mock-data";
import { CoverGreeting } from "@/modules/guest/components/opening/CoverGreeting";
import type { InvitedGuest } from "@/modules/guest/lib/greeting";
import { RolledLetterIcon } from "./icons";
import { themeVars } from "./palette";
import { Binding, LeafRule, Names, Roller } from "./text";
import "./scene.css";

/** The closed letter between its rollers: the binding, the heading and the names. Quite still. `tap`: with the words that open it. */
function Still({ invitation: inv, template, guest, tap }: { invitation: Invitation; template: Template; guest?: InvitedGuest; tap?: boolean }) {
  const type = eventType(template.eventType);
  return (
    <span className="ci-cover-letter">
      <Roller />
      <span className="ci-cover-paper">
        <Binding />
        {guest && <CoverGreeting guest={guest} accent={template.theme.accent} />}
        <span className="ci-heading"><span lang="km" className="font-moul">{type.headingKm}</span><span lang="en" className="font-serif italic">{type.headingEn}</span></span>
        <Names invitation={inv} room="100cqw - 56px" />
        <LeafRule />
        {tap && <span className="ci-btn ci-btn-full ci-cover-tap"><RolledLetterIcon size={24} /><span lang="km">ចុចដើម្បីបើក</span><span lang="en">Tap to open</span></span>}
      </span>
      <Roller />
    </span>
  );
}

/** Basic's cover ground: plain ivory over the whole window, because the open letter is wider than the guest column on computers. */
export const IvoryCoverFrame = () => <span aria-hidden className="ci-cover-ground" />;

export function IvoryCoverContent({ invitation, template, guest }: { invitation: Invitation; template: Template; guest?: InvitedGuest }) {
  return <span className="ci-cover" style={themeVars(template.theme)}><Still invitation={invitation} template={template} guest={guest} tap /></span>;
}

/** The same screen in previews (the pay page, the picker). */
export function IvoryCoverCard({ invitation: inv, className }: { invitation: Invitation; className?: string }) {
  const template = getTemplate(inv.templateId) ?? templates[0];
  return <div className={cn("ci-cover-card guest-one-lang", className)} style={themeVars(template.theme)}><Still invitation={inv} template={template} /></div>;
}
