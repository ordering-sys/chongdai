import { cn } from "@/lib/cn";
import { getTemplate, templates, type Invitation } from "@/lib/mock-data";
import { themeVars } from "./palette";
import { longNames } from "./text";
import { Door, Ticket, Watch } from "./Ticket";
import "./scene.css";
import "./opening.css";

/** The closed doors with the ticket not yet punched, held still, for previews (the pay screen, the editor's phone). */
export function LoveExpressCoverCard({ invitation: inv, className }: { invitation: Invitation; className?: string }) {
  const template = getTemplate(inv.templateId) ?? templates[0];
  return (
    <div data-long={longNames(inv) || undefined} className={cn("lx-gate lx-gate-card guest-one-lang", className)} style={themeVars(template.theme)}>
      <span className="lx-panel" data-side="left"><Door side="left" /></span>
      <span className="lx-panel" data-side="right"><Door side="right" /></span>
      <Watch />
      <Ticket invitation={inv} template={template} />
    </div>
  );
}
