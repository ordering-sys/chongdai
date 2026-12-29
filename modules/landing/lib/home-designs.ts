import { templates, type Template } from "@/lib/mock-data";
import { isSameDesign, oneDesignEach } from "@/modules/templates/lib/one-design-each";

/** A template staff put on the home page. `first`: shown before "Show all designs" is pressed. */
export type HomeTemplate = { id: string; first: boolean };

/** Used when the staff's choice can't be read: these first, then every other design. */
const DEFAULT_FIRST = ["emerald", "heritage", "parisian", "sapphire", "pavilion", "scarlet"];

/**
 * The designs for the home page, the leading ones first, and how many lead.
 * With none marked `first`, the section still opens with as many as the default.
 */
export function homeDesigns(home: HomeTemplate[] | null): { designs: Template[]; lead: number } {
  const chosen: HomeTemplate[] = home ?? [
    ...DEFAULT_FIRST.map((id) => ({ id, first: true })),
    ...templates.filter((tpl) => !DEFAULT_FIRST.includes(tpl.id)).map((tpl) => ({ id: tpl.id, first: false })),
  ];
  const pick = (first: boolean) =>
    chosen.filter((h) => h.first === first).flatMap((h) => templates.find((tpl) => tpl.id === h.id) ?? []);
  const leading = oneDesignEach(pick(true));
  const rest = oneDesignEach(pick(false)).filter((tpl) => !leading.some((other) => isSameDesign(other, tpl)));
  return { designs: [...leading, ...rest], lead: leading.length || DEFAULT_FIRST.length };
}
