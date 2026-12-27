import { cn } from "@/lib/cn";
import type { Template } from "@/lib/mock-data";
import { getDesign } from "@/modules/designs/registry";
import { sheetScroll } from "./sheets/sheet-theme";

/**
 * The guest page's ground and column. Phones see only the column; on wide screens the template's
 * own colour (a soft tint of the accent for white templates) or the design's backdrop sits around it.
 */
export function GuestColumn({ template, children }: { template: Template; children: React.ReactNode }) {
  const chrome = getDesign(template.theme.layout).chrome;
  const navy = chrome?.tone === "navy";
  return (
    <div
      className="guest-page invitation-theme min-h-dvh"
      style={{
        background: template.theme.bg.toUpperCase() === "#FFFFFF" ? `${template.theme.accent}14` : template.theme.bg,
        // A dark design's own colours for the bar and both sheets (read as --chrome-* by them).
        ...Object.fromEntries(Object.entries(chrome?.palette ?? {}).map(([k, v]) => [`--chrome-${k}`, v])),
        ...{ "--sheet-scroll": sheetScroll(template.theme, navy) },
      }}
    >
      {chrome?.Backdrop && (
        <div aria-hidden className="pointer-events-none fixed inset-0 select-none">
          <chrome.Backdrop />
        </div>
      )}
      <div
        className={cn("guest-one-lang relative mx-auto min-h-dvh max-w-[480px] ring-1", !chrome?.outline && "ring-line", navy ? "bg-[var(--chrome-bg,#0E1F3A)]" : "bg-white")}
        style={chrome?.outline ? ({ "--tw-ring-color": chrome.outline } as React.CSSProperties) : undefined}
      >
        {children}
      </div>
    </div>
  );
}
