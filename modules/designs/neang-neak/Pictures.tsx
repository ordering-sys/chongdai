import { cn } from "@/lib/cn";
import { ART } from "./palette";

const SIZES = {
  pool: { wide: [2200, 1242], tall: [1080, 1912] },
  bank: { wide: [2200, 168], tall: [1080, 239] },
  water: { wide: [2200, 856], tall: [1080, 1451] },
  under: { wide: [1920, 1080], tall: [1080, 1912] },
} as const;

/** A wide picture for tablets and computers, and the tall one a phone sees. A `card` is always as narrow as a phone. */
export function Picture({ art, className, eager = false, card = false }: { art: keyof typeof SIZES; className?: string; eager?: boolean; card?: boolean }) {
  const { wide, tall } = SIZES[art];
  return (
    <picture className={cn("nn-picture", className)}>
      {!card && <source media="(min-width: 481px)" srcSet={ART[art].wide} width={wide[0]} height={wide[1]} />}
      <img src={ART[art].tall} width={tall[0]} height={tall[1]} alt="" loading={eager ? "eager" : "lazy"} decoding={eager ? "auto" : "async"} />
    </picture>
  );
}
