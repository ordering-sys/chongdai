import { cn } from "@/lib/cn";
import { ART } from "./palette";

/** Phones held upright get the tall crop of a picture; everything else the broad one. */
const UPRIGHT = "(max-aspect-ratio: 3/4)", SLIM = "(max-aspect-ratio: 1/2)", PHONE = "(max-width: 480px) and (max-aspect-ratio: 3/4)";

/** The garden beyond the wall. Always behind the wall and apart from it, so the two can move at their own distances. */
export function Garden({ time, eager = false }: { time: "day" | "dusk"; eager?: boolean }) {
  const tall = ART.garden[time], broad = time === "day" ? ART.garden.dayWide : ART.garden.duskWide;
  return (
    <picture data-time={time} className="sp-garden">
      <source media={UPRIGHT} srcSet={tall} width={1000} height={1389} />
      <img src={broad} width={2400} height={1200} alt="" loading={eager ? "eager" : "lazy"} decoding="async" />
    </picture>
  );
}

/**
 * The limewashed wall with its one round opening. `small`: a gate with room round it, which
 * needs the broader picture on a phone too. `far`: the whole window's width of it, for the closing.
 */
export function Wall({ time = "day", small = false, far = false, eager = false }: { time?: "day" | "dusk"; small?: boolean; far?: boolean; eager?: boolean }) {
  const dusk = time === "dusk";
  return (
    <picture data-time={time} className={cn("sp-wall", far && "sp-wall-far", small && "sp-wall-small")}>
      {far ? <source media={PHONE} srcSet={dusk ? ART.wall.dusk : ART.wall.day} width={1200} height={1823} /> : !small && <source media={SLIM} srcSet={ART.wall.day} width={1200} height={1823} />}
      <img src={far ? (dusk ? ART.wall.duskWide : ART.wall.dayWide) : ART.wall.dayMid} width={far ? 2800 : 1645} height={far ? 903 : 1097} alt="" loading={eager ? "eager" : "lazy"} decoding="async" />
    </picture>
  );
}
