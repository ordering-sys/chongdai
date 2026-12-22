/**
 * The opening cover's keyboard focus ring: a line in the theme's accent just inside the edge of the screen, drawn
 * over the doors or the design's artwork. The cover button fills the screen, so a ring round it would be off screen,
 * and its own outline would be hidden under the doors. Shows only while the button (`group/cover`) has keyboard focus.
 */
export function CoverFocusRing({ accent }: { accent: string }) {
  return (
    <span
      aria-hidden
      className="pointer-events-none absolute inset-1 z-50 hidden border-2 group-focus-visible/cover:block"
      style={{ borderColor: accent }}
    />
  );
}
