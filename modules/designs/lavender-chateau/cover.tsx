import { cn } from "@/lib/cn";
import { getTemplate, type Invitation, type Template } from "@/lib/mock-data";
import type { InvitedGuest } from "@/modules/guest/lib/greeting";
import { ClosedWindow } from "./Window";

/** The closed window, held still, for previews (the pay screen, the editor's phone). */
export function LavenderChateauCoverCard({ invitation, className }: { invitation: Invitation; className?: string }) {
  return (
    <div className={cn("relative h-full overflow-hidden", className)}>
      <ClosedWindow invitation={invitation} type={getTemplate(invitation.templateId)?.eventType ?? "wedding"} card />
    </div>
  );
}

/** The Basic plan's still cover: the same window, which is simply open after the tap. */
export function LavenderChateauPlainCover({ invitation, template, guest }: { invitation: Invitation; template: Template; guest?: InvitedGuest }) {
  return <ClosedWindow invitation={invitation} type={template.eventType} guest={guest} />;
}

/** The window has its own stone, so the plain cover's border is left out. */
export const LavenderChateauNoFrame = () => null;
