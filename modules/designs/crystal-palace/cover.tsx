import { cn } from "@/lib/cn";
import { getTemplate, type Invitation, type Template } from "@/lib/mock-data";
import type { InvitedGuest } from "@/modules/guest/lib/greeting";
import { SealedHall } from "./Scene";

/** The waiting hall, held still, for previews (the pay screen, the editor's phone). Always bilingual, as previews are. */
export function CrystalPalaceCoverCard({ invitation, className }: { invitation: Invitation; className?: string }) {
  return (
    <div className={cn("relative h-full overflow-hidden", className)}>
      <SealedHall invitation={invitation} type={getTemplate(invitation.templateId)?.eventType ?? "wedding"} card />
    </div>
  );
}

/** The Basic plan's still cover: the same hall, which opens without the lamps. */
export function CrystalPalacePlainCover({ invitation, template, guest }: { invitation: Invitation; template: Template; guest?: InvitedGuest }) {
  return <SealedHall invitation={invitation} type={template.eventType} guest={guest} />;
}

/** The hall has its own edges, so the plain cover's border is left out. */
export const CrystalPalaceNoFrame = () => null;
