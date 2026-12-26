/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */
import { cn } from "@/lib/cn";
import { serif } from "./fonts";
import { ART } from "./palette";
import { Picture } from "./Pictures";

/**
 * "The Golden Cloth": under the water, two figures in outline, Neang Neak going before and
 * Preah Thong behind her with the end of her golden cloth in his hand. The film draws the cloth
 * on the canvas (./cloth.ts); where it can't, and without motion, a drawn one hangs between them.
 */
export function Legend() {
  return (
    <div className="nn-legend">
      <div aria-hidden className="nn-flood"><Picture art="under" /><span className="nn-beams" /></div>
      <span aria-hidden className="nn-flood-edge" />
      <div className="nn-tale">
        <span aria-hidden className="nn-halo" />
        <span aria-hidden className="nn-floor" />
        <img src={ART.neak} width={470} height={1200} alt="" aria-hidden loading="lazy" decoding="async" className="nn-figure" data-who="neak" />
        <img src={ART.thong} width={670} height={1200} alt="" aria-hidden loading="lazy" decoding="async" className="nn-figure" data-who="thong" />
        <svg aria-hidden viewBox="0 0 100 100" className="nn-cloth-still">
          <defs><linearGradient id="nn-cloth-gold" x1="0" x2="0" y1="0" y2="1"><stop stopColor="#F2D083" /><stop offset="0.5" stopColor="#D4A648" /><stop offset="1" stopColor="#A87A25" /></linearGradient></defs>
          <path d="M14 39 24.5 32C34 50 49 58 60.5 45.5L60.5 49C49 64 32 58 24 37L15.5 43z" fill="url(#nn-cloth-gold)" />
        </svg>
        <p className="nn-tale-words">
          <span lang="km" className="block font-moul leading-[1.95]">តោងស្បៃ</span>
          <span lang="en" className={cn(serif.className, "block leading-[1.3]")}>The Golden Cloth</span>
          <span lang="km" className="nn-size-text block leading-[1.85]">ព្រះថោង និងនាងនាគ</span>
          <span lang="en" className="nn-size-text block leading-[1.6]">Preah Thong and Neang Neak</span>
        </p>
      </div>
      <canvas aria-hidden className="nn-cloth" />
    </div>
  );
}
