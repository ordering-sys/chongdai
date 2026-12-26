/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */
import { cn } from "@/lib/cn";
import { ART } from "./palette";

const SIZES = { sky: { wide: [2200, 1242], tall: [1080, 1920] }, meadow: { wide: [2200, 1242], tall: [1080, 1913] } } as const;

/** A wide picture for tablets and computers, and the tall one a phone sees. A `card` is always as narrow as a phone. */
export function Picture({ art, className, eager = false, card = false }: { art: keyof typeof SIZES; className?: string; eager?: boolean; card?: boolean }) {
  const { wide, tall } = SIZES[art];
  return (
    <picture className={cn("kk-picture", className)}>
      {!card && <source media="(min-width: 481px)" srcSet={ART[art].wide} width={wide[0]} height={wide[1]} />}
      <img src={ART[art].tall} width={tall[0]} height={tall[1]} alt="" loading={eager ? "eager" : "lazy"} decoding={eager ? "auto" : "async"} />
    </picture>
  );
}

export type KiteName = "white" | "red";

/** One Khleng Ek: white paper with vermilion kbach, or the other way round. Its sounding bow is a layer of its own. */
export function Kite({ name, eager = false, className }: { name: KiteName; eager?: boolean; className?: string }) {
  const how = { loading: eager ? "eager" as const : "lazy" as const, decoding: eager ? "auto" as const : "async" as const };
  return (
    <span aria-hidden data-kite={name} className={cn("kk-kite", className)}>
      <img src={ART.kite[name]} width={660} height={836} {...how} alt="" />
      <img src={ART.bow} width={660} height={84} {...how} alt="" className="kk-bow" />
    </span>
  );
}

/** Cloud across the whole width, where paper and sky meet: `into` the sky it hangs from the paper, `out` of it the paper rises as a bank. */
export function CloudEdge({ way }: { way: "into" | "out" }) {
  const into = way === "into";
  return <span aria-hidden data-way={way} className="kk-cloud-edge"><img src={into ? ART.hem : ART.bank} width={2000} height={into ? 560 : 700} alt="" loading="lazy" decoding="async" /></span>;
}
