import type { EventType } from "@/lib/mock-data";
import { inviteText } from "./helpers";

/** The formal invitation sentence: Khmer, with the English under it. */
export function InviteText({ eventType }: { eventType: EventType }) {
  const text = inviteText(eventType);
  return (
    <>
      <p lang="km" className="mt-3 text-sm leading-[1.9] text-ink-soft">{text.km}</p>
      <p lang="en" className="mt-1.5 font-serif text-sm text-muted italic">{text.en}</p>
    </>
  );
}
