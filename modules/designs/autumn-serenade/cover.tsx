import { cn } from "@/lib/cn";
import { getTemplate, type Invitation, type Template } from "@/lib/mock-data";
import type { InvitedGuest } from "@/modules/guest/lib/greeting";
import { SealedRoom } from "./Scene";

/** The leaf-covered frame, held still, for previews (the pay screen, the editor's phone). Always bilingual, as previews are. */
export function AutumnSerenadeCoverCard({ invitation, className }: { invitation: Invitation; className?: string }) {
  return (
    <div className={cn("relative h-full overflow-hidden", className)}>
      <SealedRoom invitation={invitation} type={getTemplate(invitation.templateId)?.eventType ?? "wedding"} card />
    </div>
  );
}

/** The Basic plan's still cover: the same frame, which opens without the breeze. */
export function AutumnSerenadePlainCover({ invitation, template, guest }: { invitation: Invitation; template: Template; guest?: InvitedGuest }) {
  return <SealedRoom invitation={invitation} type={template.eventType} guest={guest} />;
}

/** The room has its own edges, so the plain cover's border is left out. */
export const AutumnSerenadeNoFrame = () => null;
