import type { Invitation } from "@/lib/mock-data";
import Image from "next/image";
import { cn } from "@/lib/cn";
import { formatEnglishDate, formatKhmerDate } from "@/lib/khmer";

/**
 * Blush Pavilion artwork exported from the Canva design "Blush Pavilion cover
 * artwork (no text, for website)" (DAHc7cCs2_4), 1080 × 1920. All text is laid
 * over it here so names and dates stay live.
 */
export const PAVILION_COVER_IMAGE = "/templates/pavilion/cover.jpg";

type Props = {
  groomEn: string;
  brideEn: string;
  /** ISO date; omitted dates show a dash. */
  eventDate?: string;
  /** "full" for the guest cover and previews; "thumb" drops the small lines. */
  variant?: "full" | "thumb";
  scrollHint?: boolean;
  priority?: boolean;
  sizes?: string;
  className?: string;
};

const short = (s: string) => s.split(" ").at(-1) || s;
const initial = (s: string) => short(s).charAt(0).toUpperCase();

/**
 * The Canva cover: artwork image plus text at the design's own positions.
 * Positions are percentages of the 1080 × 1920 page and font sizes are
 * container widths (cqw), so it scales from a template card to a full phone.
 */
export function PavilionCanvaCover({
  groomEn, brideEn, eventDate, variant = "full", scrollHint, priority, sizes = "(max-width: 480px) 100vw, 480px", className,
}: Props) {
  const full = variant === "full";
  const line = (inset = "inset-x-[14%]") => cn("absolute -translate-y-1/2 text-center", inset);
  return (
    <div className={cn("@container relative aspect-[9/16] w-full overflow-hidden text-maroon", className)}>
      <Image src={PAVILION_COVER_IMAGE} alt="" fill priority={priority} sizes={sizes} className="object-cover" />

      {full && (
        <>
          <div lang="km" className={cn(line(), "top-[13.2%] font-moul text-[3.4cqw] leading-[1.9] text-gold-deep")}>
            សូមរក្សាទុកកាលបរិច្ឆេទ
          </div>
          <div lang="en" className={cn(line(), "top-[17.4%] font-serif text-[4.4cqw] text-gold-deep italic")}>Save the Date</div>
        </>
      )}

      {/* Initials inside the gold ring. */}
      <div aria-hidden className="absolute top-[28.9%] left-1/2 flex -translate-x-1/2 -translate-y-1/2 items-baseline font-serif text-gold-deep">
        <span className="text-[8.9cqw] leading-none">{initial(groomEn) || "·"}</span>
        <span className="mx-[0.6cqw] text-[3.6cqw] leading-none">&amp;</span>
        <span className="translate-y-[3cqw] text-[8.9cqw] leading-none">{initial(brideEn) || "·"}</span>
      </div>

      <div lang="en" className={cn(line("inset-x-[10%]"), "top-[40.4%] font-serif text-[9cqw] leading-[1.1] wrap-break-word")}>
        {short(groomEn) || "—"} &amp; {short(brideEn) || "—"}
      </div>

      {eventDate ? (
        <>
          <div lang="en" className={cn(line(), "top-[50.1%] font-serif", full ? "text-[4.5cqw]" : "text-[5.5cqw]")}>
            {formatEnglishDate(eventDate)}
          </div>
          {full && (
            <div lang="km" className={cn(line("inset-x-[10%]"), "top-[54%] text-[3.8cqw] leading-[1.8]")}>{formatKhmerDate(eventDate)}</div>
          )}
        </>
      ) : (
        <div className={cn(line(), "top-[50.1%] opacity-60")}>—</div>
      )}

      {scrollHint && (
        <div className={cn(line(), "top-[97.3%] text-[2.8cqw] tracking-[0.12em] uppercase")}>
          <span className="inline-block animate-bounce">Scroll to open</span>
        </div>
      )}
    </div>
  );
}

/**
 * The cover inside a box of any shape (template cards, phone previews): the
 * whole 9:16 artwork stays visible and centred, and a blurred copy of it fills
 * the space around it, so the pavilion is never cropped.
 */
export function PavilionCanvaCard({ className, style, ...cover }: Props & { style?: React.CSSProperties }) {
  return (
    <div aria-hidden className={cn("relative overflow-hidden bg-[#F8DDD6]", className)} style={{ containerType: "size", ...style }}>
      <Image src={PAVILION_COVER_IMAGE} alt="" fill sizes="200px" className="scale-110 object-cover opacity-70 blur-md" />
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="shrink-0" style={{ width: "min(100cqw, 56.25cqh)" }}>
          <PavilionCanvaCover {...cover} />
        </div>
      </div>
    </div>
  );
}

/** Blush Pavilion opening card: the Canva cover, the same as guests see it. */
export function PavilionCoverCard({ invitation: inv, className }: { invitation: Invitation; className?: string }) {
  return (
    <PavilionCanvaCard
      groomEn={inv.groomEn}
      brideEn={inv.brideEn}
      eventDate={inv.eventDate}
      sizes="320px"
      className={cn("h-full", className)}
    />
  );
}
