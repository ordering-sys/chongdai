import type { EventType } from "@/lib/event-types";
import { templates, type Template } from "@/lib/mock-data";
import { isSameDesign, oneDesignEach } from "@/modules/templates/lib/one-design-each";

/** A design with a page of its own. A design made for two occasions has one template for each. */
export type Design = { slug: string; template: Template; byEvent: Partial<Record<EventType, Template>> };

/** "Lavender Château" → "lavender-chateau". Part of the page's address: renaming a design moves its page. */
const slugOf = (name: string) =>
  name.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

/** Every design once, in the order given. `ids`: the templates staff show; null when they can't be read (then all). */
export function listDesigns(ids: readonly string[] | null): Design[] {
  const shown = ids ? ids.flatMap((id) => templates.find((tpl) => tpl.id === id) ?? []) : templates;
  return oneDesignEach(shown).map((template) => ({
    slug: slugOf(template.nameEn),
    template,
    byEvent: Object.fromEntries(shown.filter((tpl) => isSameDesign(tpl, template)).map((tpl) => [tpl.eventType, tpl])),
  }));
}
