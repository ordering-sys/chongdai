import { cn } from "@/lib/cn";
import { getTemplate, type Invitation, type Template } from "@/lib/mock-data";
import type { InvitedGuest } from "@/modules/guest/lib/greeting";
import { ClosedWalls } from "./Walls";

/** The closed walls, held still, for previews (the pay screen, the editor's phone). */
export function SilkAndStoneCoverCard({ invitation, className }: { invitation: Invitation; className?: string }) {
  return (
    <div className={cn("relative h-full overflow-hidden", className)}>
      <ClosedWalls invitation={invitation} type={getTemplate(invitation.templateId)?.eventType ?? "wedding"} card />
    </div>
  );
}

/** The Basic plan's still cover: the same walls, which are simply gone after the tap. */
export function SilkAndStonePlainCover({ invitation, template, guest }: { invitation: Invitation; template: Template; guest?: InvitedGuest }) {
  return <ClosedWalls invitation={invitation} type={template.eventType} guest={guest} />;
}

/** The walls have their own edges, so the plain cover's border is left out. */
export const SilkAndStoneNoFrame = () => null;
