/** Section heading: Khmer in Moul over English in Playfair, framed by short ornament lines. */
export function SectionTitle({ km, en, accent }: { km: string; en: string; accent: string }) {
  const line = { background: `linear-gradient(to right, transparent, ${accent})` };
  return (
    <h2 className="mb-4 flex items-center justify-center gap-3 text-center">
      <span aria-hidden className="h-px w-10" style={line} />
      <span className="flex flex-col">
        <span lang="km" className="font-moul text-base leading-[1.9] text-maroon">{km}</span>
        <span lang="en" className="font-serif text-[13px] text-muted italic">{en}</span>
      </span>
      <span aria-hidden className="h-px w-10 -scale-x-100" style={line} />
    </h2>
  );
}
