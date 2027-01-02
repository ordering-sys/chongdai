import { eventForm, type EventForm } from "./event-types";
import { getTemplate, type Invitation } from "./mock-data";

/** The form (couple, birthday) of an invitation, from its template. */
export function formOfTemplate(templateId: string): EventForm {
  const template = getTemplate(templateId);
  return template ? eventForm(template.eventType) : "couple";
}

/**
 * The single name of an event that isn't a couple's, or null for a couple (who show both names their own way).
 * A language left empty borrows the other one; both are "" until the host fills them in.
 */
export function oneName(inv: Pick<Invitation, "templateId" | "mainNameKm" | "mainNameEn">): { km: string; en: string } | null {
  if (formOfTemplate(inv.templateId) === "couple") return null;
  const km = inv.mainNameKm.trim();
  const en = inv.mainNameEn.trim();
  return { km: km || en, en: en || km };
}
