import { cn } from "@/lib/cn";
import { getTemplate, type Invitation, type Template } from "@/lib/mock-data";
import type { InvitedGuest } from "@/modules/guest/lib/greeting";
import { SealedScene } from "./Envelope";

/** The sealed letter, held still, for previews (the pay screen, the editor's phone). Always bilingual, as previews are. */
export function ParisianLettersCoverCard({ invitation, className }: { invitation: Invitation; className?: string }) {
  return (
    <div className={cn("relative h-full overflow-hidden", className)}>
      <SealedScene invitation={invitation} type={getTemplate(invitation.templateId)?.eventType ?? "wedding"} card />
    </div>
  );
}

/** The Basic plan's still cover: the same sealed letter, which opens without the animation. */
export function ParisianLettersPlainCover({ invitation, template, guest }: { invitation: Invitation; template: Template; guest?: InvitedGuest }) {
  return <SealedScene invitation={invitation} type={template.eventType} guest={guest} />;
}

/** The scene has its own edges, so the plain cover's border is left out. */
export const ParisianLettersNoFrame = () => null;
