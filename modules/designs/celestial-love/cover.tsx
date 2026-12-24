import { cn } from "@/lib/cn";
import { getTemplate, type Invitation, type Template } from "@/lib/mock-data";
import type { InvitedGuest } from "@/modules/guest/lib/greeting";
import { SealedSky } from "./Scene";

/** The two stars waiting on their orbits, held still, for previews (the pay screen, the editor's phone). Always bilingual, as previews are. */
export function CelestialLoveCoverCard({ invitation, className }: { invitation: Invitation; className?: string }) {
  return (
    <div className={cn("relative h-full overflow-hidden", className)}>
      <SealedSky invitation={invitation} type={getTemplate(invitation.templateId)?.eventType ?? "wedding"} card />
    </div>
  );
}

/** The Basic plan's still cover: the same sky, which opens without the stars' journey. */
export function CelestialLovePlainCover({ invitation, template, guest }: { invitation: Invitation; template: Template; guest?: InvitedGuest }) {
  return <SealedSky invitation={invitation} type={template.eventType} guest={guest} />;
}

/** The dome has its own edges, so the plain cover's border is left out. */
export const CelestialLoveNoFrame = () => null;
