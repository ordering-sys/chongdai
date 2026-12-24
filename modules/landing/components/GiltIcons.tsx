import type { SVGProps } from "react";
import { cn } from "@/lib/cn";

/**
 * The landing page's own icons, in the brand's gold and maroon instead of a
 * generic line-icon set. Each icon is two-tone: the shape in `currentColor`
 * and its light details in `--gilt-accent` (set by `GiltSeal`, gold otherwise).
 * Functional controls (menu, close, chevrons) keep the plain icons in
 * components/ui/Icons. Decorative only.
 */

type GlyphProps = SVGProps<SVGSVGElement> & { size?: number };

function Glyph({ size = 24, children, ...props }: GlyphProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden {...props}>
      {children}
    </svg>
  );
}

const ACCENT = "var(--gilt-accent, #C9A24B)";

/** Burnished gold, lit from the top left: the hero envelope's seal. */
const COIN = "radial-gradient(circle at 32% 26%, #FFF4D6 0%, #EFD493 26%, #C9A24B 56%, #8A6A1F 100%)";

/**
 * A gold seal, like the one on the hero's envelope: the icon is engraved in it
 * in deep maroon, its details in ivory.
 */
export function GiltSeal({ children, size = 44, className }: { children: React.ReactNode; size?: number; className?: string }) {
  return (
    <span
      aria-hidden
      className={cn("relative inline-flex shrink-0 items-center justify-center rounded-full text-maroon-dark", className)}
      style={{
        width: size,
        height: size,
        background: COIN,
        boxShadow: "inset 0 1px 1px rgba(255,255,255,0.75), inset 0 -2px 4px rgba(90,21,32,0.3), 0 6px 14px -6px rgba(20,4,8,0.6)",
        ["--gilt-accent" as string]: "#FFF7E2",
      }}
    >
      {/* The seal's rim. */}
      <span className="absolute inset-[3px] rounded-full" style={{ boxShadow: "inset 0 0 0 1px rgba(110,84,24,0.45), inset 0 0 0 2px rgba(255,244,214,0.3)" }} />
      <span className="relative flex">{children}</span>
    </span>
  );
}

/**
 * A tick for lists. `gilt`: a gold seal with a maroon tick (the default);
 * `soft`: pale gold with a gold-ink tick (quieter lists); `glass`: for maroon
 * backgrounds, a translucent disc with a gold tick.
 */
export function GiltCheck({ size = 20, tone = "gilt", className }: { size?: number; tone?: "gilt" | "soft" | "glass"; className?: string }) {
  return (
    <span
      aria-hidden
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-full",
        tone === "gilt" && "text-maroon-dark",
        tone === "soft" && "bg-gold-soft text-gold-ink ring-1 ring-gold/35",
        tone === "glass" && "bg-white/15 text-gold-light",
        className,
      )}
      style={{
        width: size,
        height: size,
        ...(tone === "gilt" ? { background: COIN, boxShadow: "inset 0 1px 0 rgba(255,255,255,0.7), inset 0 -1px 2px rgba(90,21,32,0.25)" } : {}),
      }}
    >
      <svg width={size * 0.6} height={size * 0.6} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={3.2} strokeLinecap="round" strokeLinejoin="round">
        <path d="M5 12.5l4.5 4.5L19 7.5" />
      </svg>
    </span>
  );
}

/** Opening: an arched double door standing open, light through the gap and the fanlight. */
export function OpeningDoorsIcon(props: GlyphProps) {
  return (
    <Glyph {...props}>
      <path fill="currentColor" fillRule="evenodd" d="M3.5 21.5V11a8.5 8.5 0 0 1 17 0v10.5zM5.6 21.5V11.2a6.4 6.4 0 0 1 12.8 0v10.3z" />
      <path fill={ACCENT} d="M7.3 11.4a4.7 4.7 0 0 1 9.4 0z" />
      <path fill="currentColor" d="M5.6 11.4h12.8v1.3H5.6z" />
      <path fill={ACCENT} d="M9.4 13.5h5.2v7.1H9.4z" />
      <path fill="currentColor" d="M5.6 12.7l3.8.8v7.1l-3.8.9zM18.4 12.7l-3.8.8v7.1l3.8.9z" />
      <circle cx="8.3" cy="17" r=".6" fill={ACCENT} />
      <circle cx="15.7" cy="17" r=".6" fill={ACCENT} />
    </Glyph>
  );
}

/** One-tap reply: an envelope sealed with a heart. */
export function ReplyEnvelopeIcon(props: GlyphProps) {
  return (
    <Glyph {...props}>
      <path fill="currentColor" d="M4.6 5.2h14.8a1.6 1.6 0 0 1 1.6 1.6v10.9a1.6 1.6 0 0 1-1.6 1.6H4.6A1.6 1.6 0 0 1 3 17.7V6.8a1.6 1.6 0 0 1 1.6-1.6z" />
      <path fill="none" stroke={ACCENT} strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" d="M4.2 6.6L12 12.6l7.8-6" />
      <path fill="none" stroke={ACCENT} strokeOpacity=".55" strokeWidth="1" strokeLinecap="round" d="M4.2 18l5.6-4.6M19.8 18l-5.6-4.6" />
      <path fill={ACCENT} d="M12 17.4s-3.1-1.9-3.1-4.1a1.7 1.7 0 0 1 3.1-1 1.7 1.7 0 0 1 3.1 1c0 2.2-3.1 4.1-3.1 4.1z" />
    </Glyph>
  );
}

/** Map and directions: a location pin over its shadow. */
export function VenuePinIcon(props: GlyphProps) {
  return (
    <Glyph {...props}>
      <ellipse cx="12" cy="21.4" rx="4.4" ry="1" fill="currentColor" opacity=".35" />
      <path fill="currentColor" d="M12 2.2a7.2 7.2 0 0 1 7.2 7.2c0 5.3-7.2 12.1-7.2 12.1S4.8 14.7 4.8 9.4A7.2 7.2 0 0 1 12 2.2z" />
      <circle cx="12" cy="9.4" r="3" fill={ACCENT} />
      <circle cx="12" cy="9.4" r="1.2" fill="currentColor" />
    </Glyph>
  );
}

/** The KHQR gift: a wrapped present with its ribbon and bow. */
export function GiftBoxIcon(props: GlyphProps) {
  return (
    <Glyph {...props}>
      <path fill="currentColor" d="M12 8.1c-1.1-2.7-4.5-4.1-5.6-2.6-1 1.4 1.5 2.6 5.6 2.6zM12 8.1c1.1-2.7 4.5-4.1 5.6-2.6 1 1.4-1.5 2.6-5.6 2.6z" />
      <path fill="currentColor" d="M3.6 8.3h16.8a.9.9 0 0 1 .9.9v2.5a.9.9 0 0 1-.9.9H3.6a.9.9 0 0 1-.9-.9V9.2a.9.9 0 0 1 .9-.9zM4.4 13.4h15.2v6.4a1.4 1.4 0 0 1-1.4 1.4H5.8a1.4 1.4 0 0 1-1.4-1.4z" />
      <path fill={ACCENT} d="M10.9 8.3h2.2v12.9h-2.2z" />
      <circle cx="12" cy="8.1" r="1.1" fill={ACCENT} />
    </Glyph>
  );
}

/** Telegram's paper plane alone, in one colour (the brand's own mark, without its blue disc). */
export function TelegramGlyph(props: GlyphProps) {
  return (
    <Glyph {...props}>
      <path fill="currentColor" transform="translate(12 12.3) scale(1.5) translate(-11.5 -12.65)" d="M5.4 11.8l11.6-4.5c.5-.2 1 .1.8.9l-2 9.3c-.1.7-.5.8-1.1.5l-3-2.2-1.4 1.4c-.2.2-.3.3-.6.3l.2-3.1 5.6-5.1c.2-.2 0-.3-.4-.1l-6.9 4.4-3-.9c-.6-.2-.7-.6.2-.9z" />
    </Glyph>
  );
}

/** Messenger's speech bubble and bolt, in one colour (the bolt cut out of the bubble). */
export function MessengerGlyph(props: GlyphProps) {
  return (
    <Glyph {...props}>
      <path
        fill="currentColor"
        fillRule="evenodd"
        d="M12 1.5C6.1 1.5 1.5 5.8 1.5 11.6c0 3 1.2 5.6 3.3 7.4.2.2.3.4.3.6l.1 1.9c0 .6.6 1 1.2.7l2.1-.9c.2-.1.4-.1.6-.1 1 .3 2 .4 3 .4 5.9 0 10.5-4.3 10.5-10.1S17.9 1.5 12 1.5zM5.7 14.7l3.1-4.9c.5-.8 1.5-1 2.2-.4l2.5 1.8c.2.2.5.2.8 0l3.3-2.5c.4-.3 1 .2.7.6l-3.1 4.9c-.5.8-1.5 1-2.2.4l-2.5-1.8c-.2-.2-.5-.2-.8 0l-3.3 2.5c-.4.3-1-.2-.7-.6z"
      />
    </Glyph>
  );
}

/**
 * The hero's flourish: a gilded paper plane at the end of a dotted flight path,
 * the invitation on its way to the guests. `drawn` traces the path in.
 */
export function PaperPlaneFlight({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 360 120" fill="none" className={className}>
      <path
        d="M6 108C70 118 104 70 160 76s104-34 150-52"
        stroke="#C9A24B"
        strokeOpacity=".7"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeDasharray="0.1 9"
      />
      {/* The plane, folded paper: the lit wing, then the shaded one under the fold. */}
      <g transform="translate(300 4) rotate(-8) scale(2.1)">
        <path d="M22 2 2 10.5l7.5 2.7z" fill="#EFD493" />
        <path d="M22 2 9.5 13.2 12.6 21z" fill="#B08D3C" />
        <path d="M22 2 9.5 13.2l1.2 3.6z" fill="#8A6A1F" />
      </g>
    </svg>
  );
}
