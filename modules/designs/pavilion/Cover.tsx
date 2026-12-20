import type { Invitation } from "@/lib/mock-data";
import Image from "next/image";
import { cn } from "@/lib/cn";
import { formatEnglishDate, formatKhmerDate } from "@/lib/khmer";
import { PvAnd } from "./icons";

/**
 * Blush Pavilion artwork exported from the Canva design "Blush Pavilion cover
 * artwork (no text, for website)" (DAHc7cCs2_4), 1080 × 1920. All text is laid
 * over it here so names and dates stay live.
 */
export const PAVILION_COVER_IMAGE = "/templates/pavilion/cover.jpg";
/** The same artwork with the two top boughs lifted out of the sky, so they can move as layers of their own (`LivingCover.tsx`). */
export const PAVILION_COVER_PLATE = "/templates/pavilion/cover-plate.jpg";

type Props = {
  groomEn: string;
  brideEn: string;
  /** Khmer names: shown instead of the English ones when the page is in Khmer. */
  groomKm?: string;
  brideKm?: string;
  /** ISO date; omitted dates show a dash. */
  eventDate?: string;
  /** "full" for the guest cover and previews; "thumb" drops the small lines. */
  variant?: "full" | "thumb";
  scrollHint?: boolean;
  priority?: boolean;
  sizes?: string;
  className?: string;
  /** False: only the text, over artwork drawn by the caller (the guest page's living cover). */
  art?: boolean;
};

/** An ivory halo behind lines over the painting, so they read on the blush sky without a box. */
const HALO = { textShadow: "0 0 1.6cqw rgba(255,249,244,0.95), 0 0 0.5cqw rgba(255,249,244,0.9)" };
const short = (s: string) => s.split(" ").at(-1) || s;
const initial = (s: string) => short(s).charAt(0).toUpperCase();
/** A font size (in container widths) that keeps `text` on one line: `max`, or less for long text. */
const fit = (text: string, max: number, room: number) => `${Math.max(4, Math.min(max, room / Math.max(text.length, 1))).toFixed(2)}cqw`;

/**
 * The Canva cover: artwork image plus text at the design's own positions.
 * Positions are percentages of the 1080 × 1920 page and font sizes are
 * container widths (cqw), so it scales from a template card to a full phone.
 */
export function PavilionCanvaCover({
  groomEn, brideEn, groomKm, brideKm, eventDate, variant = "full", scrollHint, priority, sizes = "(max-width: 480px) 100vw, 480px", className, art = true,
}: Props) {
  const full = variant === "full";
  const line = (inset = "inset-x-[14%]") => cn("absolute -translate-y-1/2 text-center", inset);
  return (
    <div className={cn("@container relative aspect-[9/16] w-full overflow-hidden text-pv-rose", className)}>
      {art && <Image src={PAVILION_COVER_IMAGE} alt="" fill priority={priority} sizes={sizes} className="object-cover" />}

      {full && (
        <>
          <div lang="km" className={cn(line(), "top-[13.2%] font-moul text-[3.8cqw] leading-[1.9] text-pv-gold-deep")} style={HALO}>
            សូមរក្សាទុកកាលបរិច្ឆេទ
          </div>
          <div lang="en" className={cn(line(), "top-[17.4%] font-serif text-[4.6cqw] text-pv-gold-deep italic")} style={HALO}>Save the Date</div>
        </>
      )}

      {/* Initials inside the gold ring. */}
      <div aria-hidden className="absolute top-[28.9%] left-1/2 flex -translate-x-1/2 -translate-y-1/2 items-baseline font-serif text-pv-gold-deep" style={HALO}>
        <span className="text-[8.9cqw] leading-none">{initial(groomEn) || "·"}</span>
        <PvAnd className="mx-[0.8cqw] text-[5cqw] leading-none" />
        <span className="translate-y-[3cqw] text-[8.9cqw] leading-none">{initial(brideEn) || "·"}</span>
      </div>

      {/* The names stay on one line, between the ring and the divider: longer names get a smaller size. */}
      {groomKm && brideKm && (
        <div
          lang="km"
          className={cn(line("inset-x-[6%]"), "top-[40.4%] font-moul leading-[1.9] whitespace-nowrap")}
          style={{ fontSize: fit(`${short(groomKm)} និង ${short(brideKm)}`, 6.6, 150), ...HALO }}
        >
          {short(groomKm)} <span className="text-[0.72em] text-pv-gold-deep">និង</span> {short(brideKm)}
        </div>
      )}
      <div
        lang="en"
        className={cn(line("inset-x-[6%]"), !(groomKm && brideKm) && "lang-both", "top-[40.4%] font-serif leading-[1.1] whitespace-nowrap")}
        style={{ fontSize: fit(`${short(groomEn)} & ${short(brideEn)}`, 9, 158), ...HALO }}
      >
        {short(groomEn) || "—"} <PvAnd className="mx-[0.1em]" /> {short(brideEn) || "—"}
      </div>

      {eventDate ? (
        <>
          <div lang="en" className={cn(line(), "top-[50.1%] font-serif", full ? "text-[4.5cqw]" : "text-[5.5cqw]")}>
            <span className={cn(full && "inline-block rounded-full border border-pv-gold/60 bg-pv-paper/80 px-[4.5cqw] py-[0.8cqw] text-pv-rose-dark shadow-[0_1cqw_3cqw_-1.5cqw_rgba(126,44,65,0.35)] backdrop-blur-[2px]")}>
              {formatEnglishDate(eventDate)}
            </span>
          </div>
          {full && (
            <div lang="km" className={cn(line("inset-x-[6%]"), "pv-km-date top-[54%] text-[3.8cqw] leading-[1.8]")}>
              <span className="inline-block rounded-full border border-pv-gold/60 bg-pv-paper/80 px-[4.5cqw] py-[0.6cqw] font-medium text-pv-rose-dark shadow-[0_1cqw_3cqw_-1.5cqw_rgba(126,44,65,0.35)] backdrop-blur-[2px]">
                {formatKhmerDate(eventDate)}
              </span>
            </div>
          )}
        </>
      ) : (
        <div className={cn(line(), "top-[50.1%] opacity-60")}>—</div>
      )}

      {scrollHint && (
        <div className={cn(line(), "top-[88.5%] flex justify-center text-[3.2cqw] text-pv-rose-dark")}>
          <span className="flex items-center gap-[1.5cqw] rounded-full border border-pv-gold/50 bg-pv-paper/85 px-[4cqw] py-[0.4cqw] shadow-[0_1cqw_3cqw_-1.5cqw_rgba(126,44,65,0.35)] backdrop-blur-[2px]">
          <span lang="km" className="leading-[1.7]">រំកិលចុះដើម្បីអាន</span>
          <span lang="en" className="tracking-[0.12em] uppercase">Scroll to read</span>
          <svg aria-hidden viewBox="0 0 24 24" className="size-[5cqw] motion-safe:animate-bounce" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
            <path d="m6 9 6 6 6-6" />
          </svg>
          </span>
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
