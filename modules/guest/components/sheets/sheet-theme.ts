import "./sheet-scroll.css";
import { inputClass } from "@/components/ui/field";
import type { Template } from "@/lib/mock-data";

/** Colours of the RSVP and gift sheets: the app's light sheet, or navy and gold (a design's `chrome.tone`). */
export const SHEET_LIGHT = {
  body: "text-ink-soft", label: "text-ink-soft", muted: "text-muted", error: "text-maroon",
  input: inputClass,
  yesOn: "border-jade bg-jade-soft text-jade-ink", noOn: "border-maroon bg-rose-soft text-maroon", choiceOff: "border-line-strong bg-white text-charcoal",
  stepper: "border-line-strong bg-white text-maroon",
  notice: "bg-gold-soft text-gold-ink", alert: "bg-rose-soft text-maroon",
  thanksBadge: "bg-gold-soft text-maroon", thanksKm: "text-maroon", quiet: "",
  note: "bg-ivory", save: "bg-maroon text-white hover:bg-maroon-dark",
};
export const SHEET_NAVY: typeof SHEET_LIGHT = {
  body: "text-[#F6EBD0]", label: "text-gold-light", muted: "text-[var(--chrome-muted,#A9B6CC)]", error: "text-[#F2A7A7]",
  input:
    "w-full min-w-0 rounded-card border-[1.5px] border-[var(--chrome-line,#3A5480)] bg-[var(--chrome-panel,#16305A)] text-[#F6EBD0] outline-none transition-[border-color,box-shadow] duration-150 " +
    "placeholder:text-[var(--chrome-faint,#7D8BA6)] focus:border-gold focus:ring-3 focus:ring-gold/30 aria-invalid:border-[#F2A7A7]",
  yesOn: "border-gold bg-[var(--chrome-choice,#24406E)] text-gold-light", noOn: "border-gold bg-[var(--chrome-choice,#24406E)] text-gold-light", choiceOff: "border-[var(--chrome-line,#3A5480)] bg-[var(--chrome-panel,#16305A)] text-[#F6EBD0]",
  stepper: "border-[var(--chrome-line,#3A5480)] bg-[var(--chrome-panel,#16305A)] text-gold-light",
  notice: "border border-gold/40 bg-[var(--chrome-panel,#16305A)] text-gold-light", alert: "border border-[#F2A7A7]/50 bg-[var(--chrome-panel,#16305A)] text-[#F2A7A7]",
  thanksBadge: "border border-gold/60 bg-[var(--chrome-panel,#16305A)] text-gold-light", thanksKm: "text-gold-light",
  quiet: "border-[1.5px] border-gold/60 bg-transparent text-gold-light",
  note: "border border-gold/30 bg-[var(--chrome-panel,#16305A)] text-[#F6EBD0]", save: "bg-gold text-[var(--chrome-bg,#0E1F3A)] hover:bg-gold-light",
};

export type SheetTheme = typeof SHEET_LIGHT;

/**
 * A design's own sheet look (`chrome.sheet`): its id is set as `data-design` on the
 * panel for the design's stylesheet, plus ornaments, a close mark and a thank-you picture of its own.
 */
export type SheetLook = { design: string; Decor?: React.ComponentType; CloseIcon?: React.ComponentType; Thanks?: React.ComponentType; copyQr?: boolean };

/** The sheet colours for a design's `chrome.tone`. */
export const sheetTheme = (navy: boolean): SheetTheme => (navy ? SHEET_NAVY : SHEET_LIGHT);

/**
 * The sheets' scrollbar colour (`--sheet-scroll`): the template's accent, or its main colour on a
 * light sheet when the accent is a pale one (those take dark text on their buttons).
 */
export const sheetScroll = ({ accent, bg, ctaFg }: Template["theme"], navy: boolean) => (navy || ctaFg.toUpperCase() === "#FFFFFF" ? accent : bg);
