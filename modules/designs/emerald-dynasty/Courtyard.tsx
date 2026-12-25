/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */
import { cn } from "@/lib/cn";
import { ART } from "./palette";

/** A wide window's picture, or the phone's narrower cut of the same one. scene.css sizes them by the same rule. */
function Cut({ phone, wide, size, eager }: { phone: string; wide: string; size: [number, number]; eager: boolean }) {
  return (
    <picture>
      <source media="(min-width: 481px)" srcSet={wide} />
      <img src={phone} width={size[0]} height={size[1]} alt="" loading={eager ? "eager" : "lazy"} decoding="async" fetchPriority={eager ? "high" : undefined} />
    </picture>
  );
}

/** The quiet courtyard behind the ledge, by day or at dusk: one camera, two hours. Not a picture of anybody's venue. */
export function Courtyard({ time, eager = false }: { time: "day" | "dusk"; eager?: boolean }) {
  return <span aria-hidden className={cn("ed-court", time === "day" ? "ed-day" : "ed-night")}><Cut phone={ART.court[time]} wide={ART.court[`${time}Wide`]} size={[1080, 1134]} eager={eager} /></span>;
}

/** Petals that go by between the camera and the scene. Where they are is the film's to say (./drift.ts); without it there are none. */
export function Drift({ count }: { count: number }) {
  return Array.from({ length: count }, (_, i) => <img key={i} src={i % 2 ? ART.petalTurned : ART.petal} width={200} height={134} alt="" aria-hidden loading="lazy" decoding="async" className="ed-drift" />);
}

/** The jade ledge in front of it, whose deep front carries the names. */
export function Ledge({ eager = false }: { eager?: boolean }) {
  return <span aria-hidden className="ed-ledge"><Cut phone={ART.ledge} wide={ART.ledgeWide} size={[1170, 1204]} eager={eager} /></span>;
}
