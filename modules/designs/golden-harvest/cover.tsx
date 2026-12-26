/* eslint-disable @next/next/no-img-element -- host photos are Supabase signed URLs of unknown size */
import { cn } from "@/lib/cn";
import { getTemplate, type Invitation, type Photo, type Template } from "@/lib/mock-data";
import { coverPhoto } from "@/modules/guest/components/sections";
import type { InvitedGuest } from "@/modules/guest/lib/greeting";
import { WaitingForSun } from "./Cue";
import { areLong, coupleNames } from "./palette";
import { Shelter } from "./Scene";
import { FirstWords, Waiting } from "./Words";

/** The first scene before dawn, held still: the frame in the shade, with the photograph only just to be seen. */
function Dawn({ invitation: inv, photo, type }: { invitation: Invitation; photo?: string; type: Template["eventType"] }) {
  const names = coupleNames(inv);
  return (
    <div data-long={areLong(names)} className="gh-still gh-geo-card absolute inset-0 overflow-hidden bg-[#26344A] text-center">
      <Shelter photo={photo ? <img src={photo} alt="" className="size-full object-cover object-[50%_28%]" /> : null} words={<FirstWords type={type} names={names} date={inv.eventDate} heading={false} />} />
      <Waiting />
    </div>
  );
}

/** For previews (the pay screen, the editor's phone). */
export function GoldenHarvestCoverCard({ invitation, photos = [], className }: { invitation: Invitation; photos?: Photo[]; className?: string }) {
  return (
    <div className={cn("relative h-full overflow-hidden [container-type:size]", className)}>
      <Dawn invitation={invitation} photo={coverPhoto(invitation, photos)?.url} type={getTemplate(invitation.templateId)?.eventType ?? "wedding"} />
    </div>
  );
}

/** The Basic plan's still cover: the page's own first scene, seen before dawn through a clear button (Cue.tsx). After the tap it is simply morning. */
export function GoldenHarvestPlainCover({ guest }: { guest?: InvitedGuest }) {
  return <WaitingForSun guest={guest} opening={false} />;
}

/** The field reaches the edges of the screen, so the plain cover's border is left out. */
export const GoldenHarvestNoFrame = () => null;
