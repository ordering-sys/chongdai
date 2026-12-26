import { cn } from "@/lib/cn";

/** One line in both its strokes: a faint darker edge and the pale cotton. */
const Cotton = ({ d }: { d: string }) => <><path d={d} /><path d={d} /></>;

/**
 * The two kite lines on their way down past the words, one in each margin. At the upper and the
 * lower edge of every section they stand at the same place (`--mx` in theme.css) and run
 * straight down, so that one section's lines are the next one's. Between the edges each hangs a
 * little to its own side. They are always there and never draw themselves.
 */
export function MarginLines({ className }: { className?: string }) {
  return (
    <span aria-hidden className={cn("kk-margins", className)}>
      {[-1, 1].map((side) => (
        <svg key={side} data-side={side} viewBox="0 0 40 100" preserveAspectRatio="none"><Cotton d={`M20 0C20 18 ${20 + side * 4} 26 ${20 + side * 4} 48S20 80 20 100`} /></svg>
      ))}
    </span>
  );
}

/** The same two lines where they run close together, past the programme: in from both margins over its heading, down beside the tags, and out again. */
export function CloseLines() {
  return (
    <span aria-hidden className="kk-close-lines">
      {(["in", "out"] as const).map((way) => (
        <span key={way} data-way={way}>
          <svg viewBox="0 0 100 100" preserveAspectRatio="none"><Cotton d={way === "in" ? "M0 0C0 62 100 40 100 100" : "M100 0C100 60 0 38 0 100"} /></svg>
          <svg viewBox="0 0 100 100" preserveAspectRatio="none"><Cotton d={way === "in" ? "M100 0C100 62 0 40 0 100" : "M0 0C0 60 100 38 100 100"} /></svg>
        </span>
      ))}
      <svg viewBox="0 0 12 100" preserveAspectRatio="none"><Cotton d="M0 0V100" /><Cotton d="M12 0V100" /></svg>
    </span>
  );
}
