/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */
import { Butterfly } from "./Butterfly";
import { ART } from "./palette";

/**
 * One of the two doors: a sheet of handmade paper. The left one's torn edge lies over the right one. Half of a strip
 * of real-looking grass stands in front of each, with sweet peas that grow in it, and goes with its own door. The
 * box round it is the shell's own hinged panel (or the still cover's).
 */
export function Leaf({ side }: { side: "left" | "right" }) {
  return (
    <span aria-hidden className="bw-leaf" data-side={side}>
      <img src={ART.door[side]} width={side === "left" ? 461 : 420} height={1820} alt="" fetchPriority="high" className="bw-leaf-paper" />
      <span className="bw-leaf-bank"><img src={ART.bank} width={1040} height={559} alt="" fetchPriority="high" /></span>
      <span className="bw-leaf-shade" />
    </span>
  );
}

/**
 * The lock. A living butterfly sits on the seam in the middle of the heart, and a silk thread laces the two sheets
 * together down to the paper label. On the tap it opens its wings and leaves, and the thread slips out of its holes.
 */
export const Lock = () => (
  <>
    <svg aria-hidden viewBox="0 0 60 120" fill="none" className="bw-lace">
      {[6, 34, 62, 90].map((y) => <g key={y}><ellipse cx="17" cy={y} rx="2.600" ry="3" fill="#4b5a50" /><ellipse cx="43" cy={y} rx="2.600" ry="3" fill="#4b5a50" /></g>)}
      {["M17 6 43 34 17 62 43 90 30 118", "M43 6 17 34 43 62 17 90 30 118"].map((d) => (
        <g key={d} strokeLinejoin="round" strokeLinecap="round">
          <path pathLength={1} d={d} transform="translate(1.500 2.500)" stroke="#31483d" strokeOpacity=".28" strokeWidth="3" />
          <path pathLength={1} d={d} stroke="#b9603c" strokeWidth="2.800" />
          <path pathLength={1} d={d} transform="translate(-.4 -.5)" stroke="#f3b08c" strokeWidth="1" />
        </g>
      ))}
    </svg>
    <span aria-hidden className="bw-lock"><Butterfly kind="a" mood="rest" open={16} eager /></span>
  </>
);

/** What to press: a torn paper label on the end of the thread, with the small companion asleep on its corner. */
export const Label = () => (
  <span className="bw-ask">
    <span className="bw-ask-button">
      <span lang="km">ចុចដើម្បីបើក</span><span lang="en">Tap to open</span>
      <span aria-hidden className="bw-sleeper"><Butterfly kind="b" mood="rest" open={38} eager /></span>
    </span>
  </span>
);
