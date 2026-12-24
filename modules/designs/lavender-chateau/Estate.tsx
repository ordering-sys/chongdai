/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */
import type { CSSProperties } from "react";
import "./estate.css";
import { ART } from "./palette";

/**
 * The house in its garden, in layers from the sky to the lavender, so that a moving camera
 * finds depth in it (./camera.ts). Its shutters are closed until the
 * gallery opens them. `dusk`, at the end of the day: they are open, and every layer is there a
 * second time as it is in the evening, with stars, one lamp upstairs and fireflies in the rows. The sizes are in
 * estate.css and need no script.
 */
export function Estate({ dusk = false }: { dusk?: boolean }) {
  const img = { loading: "lazy", decoding: "async" } as const;
  return (
    <div aria-hidden className="lc-estate" data-dusk={dusk || undefined}>
      <i className="lc-sky" />
      {dusk && <i className="lc-sky lc-night" />}
      {dusk && <span className="lc-stars lc-night">{STARS.map(([x, y], i) => <i key={i} style={{ left: `${x}%`, top: `${y}%`, "--n": i } as CSSProperties} />)}</span>}
      <span className="lc-clouds"><img {...img} alt="" src={ART.clouds} width={1200} height={329} /></span>
      <span className="lc-far"><img {...img} alt="" src={ART.far[0]} width={1500} height={65} />{dusk && <img {...img} alt="" src={ART.far[1]} width={1500} height={65} className="lc-night" />}</span>
      <span className="lc-home">
        <img {...img} alt="" src={dusk ? ART.house.open : ART.house.shut} width={1304} height={1149} />
        {dusk && <img {...img} alt="" src={ART.house.dusk} width={1100} height={969} className="lc-night" />}
        {dusk && <img {...img} alt="" src={ART.lamp} width={460} height={551} className="lc-lamp" />}
      </span>
      <span className="lc-field">
        <img {...img} alt="" src={ART.field.src} srcSet={ART.field.srcSet} sizes="(min-width: 700px) 2000px, 900px" width={2000} height={867} />
        {dusk && <img {...img} alt="" src={ART.fieldDusk} width={1500} height={650} className="lc-night" />}
        <i className="lc-gust" />
      </span>
      {dusk && <i className="lc-shade lc-night" />}
      {dusk && <span className="lc-flies lc-night">{FLIES.map(([x, y], i) => <i key={i} style={{ left: `${x}%`, top: `${y}%`, "--n": i } as CSSProperties} />)}</span>}
    </div>
  );
}

/** Where the stars and the fireflies are, in % of the scene. The same for everyone, so the server's page and the browser's agree. */
const STARS = [[8, 9], [17, 21], [26, 6], [33, 16], [44, 5], [52, 13], [63, 8], [71, 19], [79, 6], [88, 14], [94, 24], [12, 31], [58, 24], [39, 27]];
const FLIES = [[9, 72], [21, 83], [31, 70], [43, 88], [56, 76], [68, 69], [77, 85], [90, 74], [16, 93], [84, 95]];
