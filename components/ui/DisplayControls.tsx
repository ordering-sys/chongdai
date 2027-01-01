import { cn } from "@/lib/cn";
import { LanguageMenu } from "./LanguageMenu";
import { ThemeToggle } from "./ThemeToggle";

/** Language menu and dark mode switch, as they appear in every header except the guests' pages. */
export function DisplayControls({ className }: { className?: string }) {
  return (
    <div className={cn("relative z-20 shrink-0 items-center", className ?? "flex")}>
      <div data-guide="language"><LanguageMenu /></div>
      <ThemeToggle />
    </div>
  );
}
