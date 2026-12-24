import { Fragment, type ReactNode } from "react";
import { cn } from "@/lib/cn";
import { serif } from "./fonts";
import { Settle } from "./Settle";

/** The small pieces every section's words are set with. They render on the server. */

/** Khmer words broken only at their own spaces (names, a list of titles): browsers guess where Khmer words end, and guess wrong here. */
export function KmWords({ children, className }: { children: string; className?: string }) {
  return children.trim().split(/\s+/).map((word, i) => <Fragment key={i}>{i > 0 && " "}<span className={cn("inline-block max-w-full", className)}>{word}</span></Fragment>);
}

/** The line height for `look`, unless it brings its own. */
const leading = (usual: string, look = "") => (look.includes("leading-") ? look : cn(usual, look));

/** One line in both languages; the guest sees the one they read in. A side left empty borrows the other. `name`: English in the serif. */
export function Both({ km, en, kmClass, enClass, name = false }: { km: ReactNode; en: ReactNode; kmClass?: string; enClass?: string; name?: boolean }) {
  return (
    <>
      <span lang="km" className={cn("block", leading("leading-[1.85]", kmClass))}>{km || en}</span>
      <span lang="en" className={cn("block", name && serif.className, leading(name ? "leading-[1.3]" : "leading-[1.6]", enClass))}>{en || km}</span>
    </>
  );
}

/** A section's title: Khmer in Moul, English in the serif. */
export function Heading({ km, en, className, id }: { km: string; en: string; className?: string; id?: string }) {
  return (
    <Settle className={className}>
      <h2 id={id} className="ps-rise">
        <span lang="km" className="block font-moul text-[21px] leading-[1.95] text-balance">{km}</span>
        <span lang="en" className={cn(serif.className, "block text-[clamp(min(30px,12.5cqw),8.8cqw,38px)] leading-[1.15] text-balance")}>{en}</span>
      </h2>
    </Settle>
  );
}

/** A section's box: its own space, and an id for links. */
export function Section({ id, children, className, labelledBy }: { id?: string; children: ReactNode; className?: string; labelledBy?: string }) {
  return <section id={id} aria-labelledby={labelledBy} className={cn("ps-ground px-7", className)}>{children}</section>;
}
