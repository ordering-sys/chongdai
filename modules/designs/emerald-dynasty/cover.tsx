import { cn } from "@/lib/cn";
import { getTemplate, type Invitation, type Template } from "@/lib/mock-data";
import type { InvitedGuest } from "@/modules/guest/lib/greeting";
import { areLong, coupleNames } from "./palette";
import { Bough, CoverWords, Seal } from "./Panels";

function Closed({ invitation: inv, type, guest, className }: { invitation: Invitation; type: Template["eventType"]; guest?: InvitedGuest; className: string }) {
  const names = coupleNames(inv);
  return (
    <span data-long={areLong(names)} className={cn("absolute inset-0 block overflow-hidden text-center", className)}>
      <span aria-hidden data-side="left" className="absolute inset-y-0 left-0 block w-1/2"><span className="ed-face"><span className="ed-inlay" /></span></span>
      <span aria-hidden data-side="right" className="absolute inset-y-0 right-0 block w-1/2"><span className="ed-face"><span className="ed-inlay" /></span></span>
      <Bough />
      <Seal className="ed-lock" />
      <CoverWords type={type} names={names} date={inv.eventDate} guest={guest} />
    </span>
  );
}

/** The closed panels, held still, for previews (the pay screen, the editor's phone). */
export function EmeraldDynastyCoverCard({ invitation, className }: { invitation: Invitation; className?: string }) {
  return (
    <div className={cn("relative h-full overflow-hidden [container-type:size]", className)}>
      <Closed invitation={invitation} type={getTemplate(invitation.templateId)?.eventType ?? "wedding"} className="ed-geo-card" />
    </div>
  );
}

/** The Basic plan's still cover: the same panels, which are simply gone after the tap. */
export function EmeraldDynastyPlainCover({ invitation, template, guest }: { invitation: Invitation; template: Template; guest?: InvitedGuest }) {
  return <Closed invitation={invitation} type={template.eventType} guest={guest} className="ed-geo-doors" />;
}

/** The panels reach the edges of the screen, so the plain cover's border is left out. */
export const EmeraldDynastyNoFrame = () => null;
