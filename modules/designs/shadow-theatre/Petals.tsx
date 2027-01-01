import type { CSSProperties } from "react";

/** A few petals of the real blossom, falling through the lamplight (motion.css). `few`: behind words. */
export function Petals({ few }: { few?: boolean }) {
  const all: [number, number, number, number, number][] = [[12, 17, 9.5, -1, 20], [31, 12, 12.5, -6.5, -26], [66, 14, 11, -3.4, 24], [84, 19, 10, -8, -18], [50, 11, 14, -11, 14]];
  return <span aria-hidden className="st-petals">{(few ? all.slice(0, 3) : all).map(([x, size, time, wait, sway]) => <i key={x} style={{ "--x": `${x}%`, "--z": `${size}px`, "--t": `${time}s`, "--w": `${wait}s`, "--y": `${sway}px` } as CSSProperties} />)}</span>;
}
