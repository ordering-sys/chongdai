/* eslint-disable @next/next/no-img-element -- host photos are Supabase signed URLs of unknown size; design art is sized by CSS */
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { serif } from "./fonts";
import { ART, initial, type Names } from "./palette";
import { Kite, Picture } from "./Pictures";
import "./scene.css";
import "./theme.css";

/** The couple's own mark: their two first letters on a round paper tag. */
export function Tag({ names: n, className }: { names: Names; className?: string }) {
  return (
    <span aria-hidden className={cn("kk-mark", className)}>
      <span lang="km" className="font-moul">{initial(n.groomKm)}<i>&amp;</i>{initial(n.brideKm)}</span>
      <span lang="en" className={serif.className}>{initial(n.groomEn)}<i>&amp;</i>{initial(n.brideEn)}</span>
    </span>
  );
}

/** Red cotton wound over the place where two bamboo strips meet. */
export const Lashing = ({ at }: { at?: string }) => (
  <svg viewBox="0 0 22 22" aria-hidden data-at={at} className="kk-lashing">
    <path d="M3 7l12 12M5.500 4.500l12 12M8.500 3l11 11M15 3 3 15M17.500 5.500l-12 12M19 8.500l-11 11" stroke="#8d2411" strokeWidth="2.600" strokeLinecap="round" fill="none" />
    <path d="M3 7l12 12M5.500 4.500l12 12M8.500 3l11 11" stroke="#c8452a" strokeWidth="1.500" strokeLinecap="round" fill="none" />
    <path d="M15 3 3 15M17.500 5.500l-12 12M19 8.500l-11 11" stroke="#d9573a" strokeWidth="1.500" strokeLinecap="round" fill="none" />
  </svg>
);

/** The thin strip that curls up from an upper corner, with its tuft of palm fibre. */
const Curl = ({ side }: { side: "left" | "right" }) => (
  <svg viewBox="0 0 60 84" aria-hidden data-side={side} className="kk-curl">
    <g fill="none" strokeLinecap="round">
      <path d="M52 82C22 78 6 58 12 34" stroke="#7a5a32" strokeWidth="4.600" /><path d="M52 81.500C22 77.500 6.500 58 12 34" stroke="#e3bf7c" strokeWidth="2.800" />
      <path d="M12 34C6 24 3 14 5 4M12 34C10 22 11 12 14 2M12 34c2-11 6-19 12-26M12 34C5 28 0 22-2 14M12 34c5-8 11-13 18-16" stroke="#8b744c" strokeWidth="2" /><path d="M12 34C6 24 3 14 5 4M12 34C10 22 11 12 14 2M12 34c2-11 6-19 12-26M12 34C5 28 0 22-2 14M12 34c5-8 11-13 18-16" stroke="#f4e6c4" strokeWidth="1.200" />
      <path d="M8.500 36.500l7-2.500" stroke="#be3419" strokeWidth="3" />
    </g>
  </svg>
);

/**
 * The portrait's frame, built like a kite: a rim of split bamboo tied at the corners, a white
 * paper margin with cut-paper kbach along its foot, the sounding bow across the top, a curl with
 * a tuft at each upper corner. The bamboo and all ornament stay on the margin. One set of
 * measures (`--fw`, `--fh` in scene.css) sizes the frame and the photograph together.
 */
export function Frame({ photo, tag, eager = true }: { photo: ReactNode; tag: ReactNode; eager?: boolean }) {
  return (
    <div className="kk-frame">
      <Curl side="left" /><Curl side="right" />
      <span aria-hidden className="kk-frame-paper"><img src={ART.kbach} width={900} height={290} alt="" loading={eager ? "eager" : "lazy"} /></span>
      <div className="kk-photo">{photo}</div>
      {(["left", "right", "top", "bottom"] as const).map((at) => <i key={at} aria-hidden data-at={at} className="kk-rod" />)}
      {["left top", "right top", "left bottom", "right bottom"].map((at) => <Lashing key={at} at={at} />)}
      <img src={ART.bow} width={660} height={84} alt="" aria-hidden loading={eager ? "eager" : "lazy"} className="kk-frame-bow" />
      {tag}
      <img src={ART.spray} width={560} height={510} alt="" aria-hidden loading={eager ? "eager" : "lazy"} className="kk-spray" />
    </div>
  );
}

/**
 * The high sky with both kites, the portrait and the names: what the first scene and the still
 * covers are made of. The settled look is the base CSS (scene.css); before the wind the kites
 * wait large at the lower edge. The cotton lines and the tails are drawn on the canvas by
 * heroFilm.ts, behind the kites and the frame. `children` comes over everything.
 */
export function HighSky({ photo, tag, words, eager = true, card = false, children }: { photo: ReactNode; tag: ReactNode; words: ReactNode; eager?: boolean; card?: boolean; children?: ReactNode }) {
  const cloud = (name: string) => <img src={ART.cloud} width={1000} height={642} alt="" aria-hidden loading={eager ? "eager" : "lazy"} data-cloud={name} className="kk-cloud" />;
  return (
    <>
      <div aria-hidden className="kk-sky"><Picture art="sky" eager={eager} card={card} /></div>
      {cloud("far")}{cloud("low")}
      {!card && <canvas aria-hidden className="kk-lines" />}
      <Kite name="red" eager={eager} />
      <Kite name="white" eager={eager} />
      <Frame photo={photo} tag={tag} eager={eager} />
      <div className="kk-words">{words}</div>
      {children}
    </>
  );
}
