import { cn } from "@/lib/cn";
import { getTemplate, templates, type Invitation } from "@/lib/mock-data";
import { Ask, Leaf, Lintel, Plaque } from "./Lift";
import { themeVars } from "./palette";
import { longNames } from "./text";
import "./scene.css";
import "./opening.css";

/** The closed lift, held still, for previews (the pay screen, the editor's phone). */
export function DecoSoireeCoverCard({ invitation: inv, className }: { invitation: Invitation; className?: string }) {
  const template = getTemplate(inv.templateId) ?? templates[0];
  return (
    <div data-long={longNames(inv) || undefined} className={cn("ds-gate ds-gate-card guest-one-lang", className)} style={themeVars(template.theme)}>
      <span className="ds-panel" data-side="left"><Leaf side="left" /></span>
      <span className="ds-panel" data-side="right"><Leaf side="right" /></span>
      <Plaque invitation={inv} template={template} ask={<Ask />} />
      <Lintel />
    </div>
  );
}
