/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */
import { BIRD, type Pattern } from "./palette";

/**
 * One puppet, cut from hide and held together by brass pins: a tail, a body, a neck with its head and a
 * wing, each turning about its own pin, and the rods that hold it up. The joints are places in the
 * artwork's own measure (`--b` is one unit), so no size or turned phone can take the pieces apart. The
 * bird on the right is the left one in a mirror, with its own crest and wing. Poses are in rig.css.
 */
export function Bird({ side, eager }: { side: "left" | "right"; eager?: boolean }) {
  const kind: Pattern = side === "left" ? "a" : "b", loading = eager ? undefined : "lazy";
  return (
    <span aria-hidden className="st-bird" data-side={side}>
      <span className="st-bird-move">
        <i className="st-rod" />
        <span className="st-tail"><img src={BIRD.tail} width={560} height={675} alt="" loading={loading} /></span>
        <img src={BIRD.body} width={420} height={341} alt="" loading={loading} className="st-body" />
        <span className="st-neck"><img src={BIRD.head[kind]} width={380} height={524} alt="" loading={loading} /></span>
        <span className="st-wing"><i className="st-rod st-wing-rod" /><img src={BIRD.wing[kind]} width={1000} height={580} alt="" loading={loading} /></span>
      </span>
    </span>
  );
}

/** Both birds, beak to beak. Their place is the point where the beaks touch. */
export const Pair = ({ eager }: { eager?: boolean }) => <><Bird side="left" eager={eager} /><Bird side="right" eager={eager} /></>;
