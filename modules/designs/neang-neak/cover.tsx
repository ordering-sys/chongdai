/* eslint-disable @next/next/no-img-element -- host photos are Supabase signed URLs of unknown size */
import { cn } from "@/lib/cn";
import { getTemplate, type Invitation, type Photo, type Template } from "@/lib/mock-data";
import { coverPhoto } from "@/modules/guest/components/sections";
import type { InvitedGuest } from "@/modules/guest/lib/greeting";
import { AtThePool } from "./Cue";
import { areLong, coupleNames } from "./palette";
import { Medal, Pool } from "./Scene";
import { FirstWords, Waiting } from "./Words";

/** The first scene under the water, held still: the two Nagas on both sides of the pearl. */
function Still({ invitation: inv, photo, type }: { invitation: Invitation; photo?: string; type: Template["eventType"] }) {
  const names = coupleNames(inv);
  return (
    <div data-long={areLong(names)} className="nn-still nn-geo-card absolute inset-0 overflow-hidden bg-[#062D32] text-center">
      <Pool card eager={false} photo={photo ? <img src={photo} alt="" className="size-full object-cover object-[50%_28%]" /> : null} medal={<Medal names={names} />} words={<FirstWords type={type} names={names} date={inv.eventDate} heading={false} />} />
      <Waiting type={type} names={names} />
    </div>
  );
}

/** For previews (the pay screen, the editor's phone). */
export function NeangNeakCoverCard({ invitation, photos = [], className }: { invitation: Invitation; photos?: Photo[]; className?: string }) {
  return (
    <div className={cn("relative h-full overflow-hidden [container-type:size]", className)}>
      <Still invitation={invitation} photo={coverPhoto(invitation, photos)?.url} type={getTemplate(invitation.templateId)?.eventType ?? "wedding"} />
    </div>
  );
}

/** The Basic plan's still cover: the page's own first scene, seen under the water through a clear button (Cue.tsx). After the tap it is simply morning over the pool. */
export function NeangNeakPlainCover(props: { invitation: Invitation; template: Template; guest?: InvitedGuest }) {
  return <AtThePool {...props} opening={false} />;
}

/** The pool reaches the edges of the screen, so the plain cover's border is left out. */
export const NeangNeakNoFrame = () => null;
