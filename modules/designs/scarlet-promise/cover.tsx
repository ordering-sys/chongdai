import { cn } from "@/lib/cn";
import { getTemplate, type Invitation, type Template } from "@/lib/mock-data";
import type { InvitedGuest } from "@/modules/guest/lib/greeting";
import { coupleNames } from "./palette";
import { Clasp, Roller, Tag, Tied, TitleSilk } from "./Scroll";

/** The scroll, tied and quite still. */
function Closed({ invitation: inv, type, guest, className }: { invitation: Invitation; type: Template["eventType"]; guest?: InvitedGuest; className: string }) {
  return (
    <span data-guest={guest ? "" : undefined} className={cn("sp-closed absolute inset-0 block overflow-hidden text-center", className)}>
      <span className="sp-limewash" />
      <span className="sp-hang"><span className="sp-cloth"><TitleSilk type={type} names={coupleNames(inv)} date={inv.eventDate} /></span></span>
      <Roller><Tied /><Clasp /></Roller>
      <Tag guest={guest} />
    </span>
  );
}

/** For previews (the pay screen, the editor's phone). */
export function ScarletPromiseCoverCard({ invitation, className }: { invitation: Invitation; className?: string }) {
  return (
    <div className={cn("relative h-full overflow-hidden [container-type:size]", className)}>
      <Closed invitation={invitation} type={getTemplate(invitation.templateId)?.eventType ?? "wedding"} className="sp-geo-card" />
    </div>
  );
}

/** The Basic plan's still cover: the same tied scroll, which is simply gone after the tap. */
export function ScarletPromisePlainCover({ invitation, template, guest }: { invitation: Invitation; template: Template; guest?: InvitedGuest }) {
  return <Closed invitation={invitation} type={template.eventType} guest={guest} className="sp-geo-doors" />;
}

/** The wall reaches the edges of the screen, so the plain cover's border is left out. */
export const ScarletPromiseNoFrame = () => null;
