import { cn } from "@/lib/cn";
import { getTemplate, templates, type Invitation } from "@/lib/mock-data";
import { Gate } from "./Gate";
import { themeVars } from "./palette";
import "./scene.css";
import "./opening.css";

/** The closed cover, held still, for previews (the pay screen, the editor's phone). */
export function BalloonSkyCoverCard({ invitation: inv, className }: { invitation: Invitation; className?: string }) {
  const template = getTemplate(inv.templateId) ?? templates[0];
  return (
    <div className={cn("bs-gate bs-gate-card guest-one-lang", className)} style={themeVars(template.theme)}>
      <Gate invitation={inv} template={template} still />
    </div>
  );
}
