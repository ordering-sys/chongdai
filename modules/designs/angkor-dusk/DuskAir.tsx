import type { CSSProperties } from "react";
import { cn } from "@/lib/cn";
import "./scene.css";

// Across, down, size and way of flying. Fixed, so that the server and the browser agree. Most keep to the water and the sides, clear of words and faces.
const LIGHTS = [
  [14, 72, 1, 0], [84, 66, 0.8, 1], [31, 84, 0.7, 2], [70, 80, 1.1, 0], [8, 48, 0.7, 1], [93, 44, 0.9, 2], [47, 73, 0.6, 1], [58, 90, 0.9, 2],
  [20, 58, 0.6, 2], [78, 54, 0.65, 0], [6, 88, 1.15, 1], [95, 82, 0.75, 0], [38, 64, 0.5, 0], [64, 62, 0.5, 2], [10, 27, 0.55, 0], [90, 24, 0.6, 1],
];

/** Fireflies over the moat. Each wanders its own way and glows in its own time (`.ad-air` in ./scene.css). */
export function DuskAir({ className }: { className?: string }) {
  return (
    <span aria-hidden className={cn("ad-air", className)}>
      {LIGHTS.map(([x, y, size, way], i) => (
        <i key={i} style={{ left: `${x}%`, top: `${y}%`, "--z": size, animationName: `ad-fly-${way}, ad-blink`, animationDuration: `${(9 + (i % 5) * 1.9).toFixed(1)}s, ${(3.1 + (i % 7) * 0.55).toFixed(2)}s`, animationDelay: `${(-i * 2.3).toFixed(1)}s, ${(-i * 1.13).toFixed(2)}s` } as CSSProperties} />
      ))}
    </span>
  );
}
