"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Stone } from "./art";
import { passage, STAND, WALK } from "./passage";
import { Print } from "./PortraitPreview";

/**
 * "The Sunlit Passage": the gallery as a walk through a stone gallery at sunset. The scene holds
 * while the page goes by. Each photograph stands whole and still in its own doorway for more than
 * half of its part; then that doorway goes past the guest on one side, an empty one opens round
 * them, and the next photograph, already to be seen beyond it, comes up. All of it is CSS on the
 * scroll (`./scene.css`), so on the way up the guest walks backwards through the same doorways.
 * One photograph stands in its doorway without a walk. This component only says which photographs
 * are near enough to be fetched.
 */
export function Gateways({ photos }: { photos: { id: string; src: string; alt: string }[] }) {
  const n = photos.length, film = n > 1, { total } = passage(n);
  const reel = useRef<HTMLDivElement>(null);
  const [reached, setReached] = useState(1);

  useEffect(() => {
    const el = reel.current;
    if (!el || !film) return;
    const look = () => {
      const { top, height, bottom } = el.getBoundingClientRect(), view = window.innerHeight;
      if (top > view * 2 || bottom < -view) return;
      // Laid out one under the other, or held: either way this is about how far the guest has come.
      const at = Math.ceil((Math.max(0, view - top) / height) * n) + 1;
      setReached((was) => Math.max(was, Math.min(n - 1, at)));
    };
    look();
    document.addEventListener("scroll", look, { capture: true, passive: true });
    return () => document.removeEventListener("scroll", look, { capture: true });
  }, [film, n]);

  /** The walk away from photograph `t`, in percent of the whole. */
  const walk = (t: number, part = 1) => `contain ${(((STAND + t) / total) * 100).toFixed(3)}% contain ${(((STAND + t + WALK * part) / total) * 100).toFixed(3)}%`;

  return (
    <div className="ad-gates-stack" ref={reel}>
      {photos.map((p, i) => {
        const names = [i > 0 && "ad-come", i < n - 1 && (i % 2 ? "ad-go-right" : "ad-go-left")].filter(Boolean), ranges = [i > 0 && walk(i - 1), i < n - 1 && walk(i)].filter(Boolean);
        return (
          <div key={p.id} className="contents">
            <div className="ad-gate" data-first={i === 0 || undefined} style={{ zIndex: (n - i) * 2, "--names": names.join(", ") || "none", "--ranges": ranges.join(", ") || "normal", "--beam": i > 0 ? walk(i - 1, 1.15) : "normal" } as CSSProperties}>
              <Print index={i} src={!film || i <= reached ? p.src : undefined} alt={p.alt}>
                <Stone light={false} />
                <span aria-hidden className="ad-beam" />
              </Print>
            </div>
            {i < n - 1 && <span aria-hidden className="ad-way" style={{ zIndex: (n - i) * 2 - 1, "--ranges": walk(i) } as CSSProperties}><Stone light={false} /></span>}
          </div>
        );
      })}
    </div>
  );
}
