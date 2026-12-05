import { cn } from "@/lib/cn";

/** Deterministic decorative QR pattern (not a real code). */
const qrCells = (() => {
  let seed = 5;
  const rnd = () => ((seed = (seed * 9301 + 49297) % 233280), seed / 233280);
  const cells: boolean[] = [];
  for (let y = 0; y < 21; y++) {
    for (let x = 0; x < 21; x++) {
      const finder = [[0, 0], [14, 0], [0, 14]].find(([cx, cy]) => x >= cx && x < cx + 7 && y >= cy && y < cy + 7);
      if (finder) {
        const dx = x - finder[0], dy = y - finder[1];
        cells.push(dx === 0 || dx === 6 || dy === 0 || dy === 6 || (dx >= 2 && dx <= 4 && dy >= 2 && dy <= 4));
      } else cells.push(rnd() > 0.5);
    }
  }
  return cells;
})();

/** `logo` puts the Chongdai app icon in the centre, as branded KHQR codes do. */
export function MockQr({ className, logo = false }: { className?: string; logo?: boolean }) {
  return (
    <div className={cn("relative", className)} aria-hidden>
      <div className="grid grid-cols-[repeat(21,minmax(0,1fr))]">
        {qrCells.map((on, i) => (
          <div key={i} className={cn("aspect-square", on ? "bg-charcoal" : "bg-white")} />
        ))}
      </div>
      {logo && (
        <span className="absolute inset-0 flex items-center justify-center">
          {/* eslint-disable-next-line @next/next/no-img-element -- tiny decorative SVG */}
          <img src="/brand/mark-gold.svg" alt="" className="size-[26%] rounded-full bg-white p-[2%]" />
        </span>
      )}
    </div>
  );
}
