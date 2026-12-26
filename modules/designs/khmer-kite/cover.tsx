import { cn } from "@/lib/cn";
import { getTemplate, type Invitation, type Photo, type Template } from "@/lib/mock-data";
import type { InvitedGuest } from "@/modules/guest/lib/greeting";
import { BeforeTheWind } from "./Cue";
import { areLong, coupleNames } from "./palette";
import { HighSky, Tag } from "./Scene";
import { FirstWords, Waiting } from "./Words";

/** The opening screen for previews (the pay screen, the editor's phone), held still: both kites waiting at the lower edge. */
export function KhmerKiteCoverCard({ invitation: inv, className }: { invitation: Invitation; photos?: Photo[]; className?: string }) {
  const names = coupleNames(inv), type = getTemplate(inv.templateId)?.eventType ?? "wedding";
  return (
    <div className={cn("relative h-full overflow-hidden [container-type:size]", className)}>
      <div data-long={areLong(names)} className="kk-still kk-geo-card absolute inset-0 overflow-hidden bg-[#D8ECF6] text-center">
        <HighSky card eager={false} photo={null} tag={<Tag names={names} />} words={<FirstWords type={type} names={names} date={inv.eventDate} heading={false} />} />
        <Waiting type={type} names={names} />
      </div>
    </div>
  );
}

/** The Basic plan's still cover: the page's own first scene, seen through a clear button (Cue.tsx). After the tap the kites simply stand in the sky. */
export function KhmerKitePlainCover(props: { invitation: Invitation; template: Template; guest?: InvitedGuest }) {
  return <BeforeTheWind {...props} opening={false} />;
}

/** The sky reaches the edges of the screen, so the plain cover's border is left out. */
export const KhmerKiteNoFrame = () => null;
