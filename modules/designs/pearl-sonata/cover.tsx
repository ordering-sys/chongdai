import { cn } from "@/lib/cn";
import { getTemplate, type Invitation, type Template } from "@/lib/mock-data";
import type { InvitedGuest } from "@/modules/guest/lib/greeting";
import { ClosedCase } from "./Case";

/** The closed case, held still, for previews (the pay screen, the editor's phone). */
export function PearlSonataCoverCard({ invitation, className }: { invitation: Invitation; className?: string }) {
  return (
    <div className={cn("relative h-full overflow-hidden", className)}>
      <ClosedCase invitation={invitation} type={getTemplate(invitation.templateId)?.eventType ?? "wedding"} card />
    </div>
  );
}

/** The Basic plan's still cover: the same case, which is simply open after the tap. */
export function PearlSonataPlainCover({ invitation, template, guest }: { invitation: Invitation; template: Template; guest?: InvitedGuest }) {
  return <ClosedCase invitation={invitation} type={template.eventType} guest={guest} />;
}

/** The case lies on its own table, so the plain cover's border is left out. */
export const PearlSonataNoFrame = () => null;
