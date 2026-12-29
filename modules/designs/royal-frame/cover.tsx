import { cn } from "@/lib/cn";
import { getTemplate, templates, type Invitation, type Photo } from "@/lib/mock-data";
import { coverPhoto } from "@/modules/guest/components/sections";
import { RoyalFrame } from "./art";
import { First } from "./Hero";
import { coupleNames, themeVars } from "./palette";
import "./scene.css";
import "./theme.css";

/** The first scene as it stands after the opening, held still, for previews (the pay screen, the editor's phone). */
export function RoyalMaroonCoverCard({ invitation: inv, photos = [], className }: { invitation: Invitation; photos?: Photo[]; className?: string }) {
  const template = getTemplate(inv.templateId) ?? templates[0];
  return (
    <div className={cn("rf-lacquered guest-one-lang relative h-full overflow-hidden [container-type:size]", className)} style={themeVars(template.theme)}>
      <RoyalFrame color="var(--rf-accent)" />
      <div className="rf-geo-card absolute inset-0 text-center">
        <span aria-hidden className="rf-light" />
        <First names={coupleNames(inv)} type={template.eventType} date={inv.eventDate} photo={coverPhoto(inv, photos)?.url} alt="" eager={false} />
      </div>
    </div>
  );
}
