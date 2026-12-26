/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */
import { cn } from "@/lib/cn";
import { ART } from "./palette";

type Size = { wide: string; tall: string };

/** A wide picture for tablets and computers, and the part of it that a phone sees. Both stand on the same units (scene.css). */
export function Land({ art, className, eager = false, size }: { art: Size; className?: string; eager?: boolean; size: { wide: [number, number]; tall: [number, number] } }) {
  const loading = eager ? "eager" : "lazy";
  return (
    <picture className={cn("gh-land", className)}>
      <source media="(min-width: 481px)" srcSet={art.wide} width={size.wide[0]} height={size.wide[1]} />
      <img src={art.tall} width={size.tall[0]} height={size.tall[1]} alt="" loading={loading} decoding={eager ? "auto" : "async"} />
    </picture>
  );
}

const GROUND = { wide: [2200, 558], tall: [1080, 868] } as const, TREES = { wide: [2200, 220], tall: [1080, 342] } as const;
export const Ground = ({ hour, eager, className }: { hour: "dawn" | "morning" | "late"; eager?: boolean; className?: string }) => <Land art={ART.field[hour]} size={{ wide: [...GROUND.wide], tall: [...GROUND.tall] }} eager={eager} className={cn("gh-ground", className)} />;
export const Trees = ({ eager, className }: { eager?: boolean; className?: string }) => <Land art={ART.trees} size={{ wide: [...TREES.wide], tall: [...TREES.tall] }} eager={eager} className={cn("gh-trees", className)} />;

/** The beam of the shelter and the edge of its palm-leaf roof. */
export const Eave = ({ eager = false }: { eager?: boolean }) => <img src={ART.eave} width={1800} height={360} alt="" loading={eager ? "eager" : "lazy"} decoding="async" className="gh-eave" />;

/** Loose sunflower petals on the wind, near the camera. */
export function Drift({ count }: { count: number }) {
  return Array.from({ length: count }, (_, i) => <img key={i} src={ART.petals[i % ART.petals.length]} width={96} height={96} alt="" aria-hidden loading="lazy" decoding="async" className="gh-drift" />);
}
