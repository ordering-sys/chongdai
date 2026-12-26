/* eslint-disable @next/next/no-img-element -- host photos are Supabase signed URLs of unknown size; design art is sized by CSS */
import type { ReactNode } from "react";
import { Drift, Eave, Ground, Trees } from "./Field";
import { ART } from "./palette";
import "./scene.css";
import "./theme.css";

/** One row of rice at arm's length. It leans from its foot when the wind comes by. */
const Row = ({ eager }: { eager: boolean }) => <span className="gh-row"><img src={ART.near} width={1800} height={405} alt="" loading={eager ? "eager" : "lazy"} /></span>;

/** Heavy heads of rice, so close to the lens that they fill the view: one side of the curtain, with the letter's paper behind it. */
const Side = ({ side }: { side: "left" | "right" }) => (
  <>
    <span className="gh-half" data-side={side} />
    {[0, 1, 2, 3].map((i) => <span key={i} className="gh-heads" data-side={side} data-i={i}><img src={ART.heads} width={720} height={1440} alt="" loading="lazy" decoding="async" /></span>)}
  </>
);

/**
 * The field seen from the shade of its shelter, from the sky to the nearest rice: what the
 * first scene and the still covers are made of. The settled look is the morning; before the
 * opening, `.gh-dawn` layers lie over it (scene.css). `photo` is what hangs in the frame.
 */
export function Shelter({ photo, words, film = false, eager = true }: { photo: ReactNode; words: ReactNode; film?: boolean; eager?: boolean }) {
  return (
    <>
      <div aria-hidden className="gh-far">
        <span className="gh-sky" />
        <span className="gh-sky gh-dawn gh-sky-dawn" />
        <span className="gh-at">
          <span className="gh-glow" />
          <span className="gh-sun" />
          <span className="gh-line" />
          <Trees eager={eager} />
          <Trees eager={eager} className="gh-dawn gh-trees-dawn" />
          <Ground hour="dawn" eager={eager} />
          <span className="gh-lit"><span><Ground hour="morning" eager={eager} /></span></span>
          <span className="gh-glint" />
          <span className="gh-gust"><i /></span>
          <span className="gh-mist"><i /><i /></span>
        </span>
      </div>
      <div className="gh-hang">
        <div className="gh-sway">
          <span aria-hidden className="gh-cords"><i /><i /></span>
          <div className="gh-frame">
            <div className="gh-pane">{photo}<span aria-hidden className="gh-dawn gh-pane-dawn" /></div>
            <span aria-hidden className="gh-weave gh-weave-dark" />
            <span aria-hidden className="gh-reveal"><span className="gh-weave" /></span>
            <span aria-hidden className="gh-flower"><img src={ART.sunflower} width={420} height={405} alt="" /><img src={ART.sunflower} width={420} height={405} alt="" className="gh-dawn" /></span>
            <span aria-hidden className="gh-cross"><img src={ART.cross} width={560} height={487} alt="" /><img src={ART.cross} width={560} height={487} alt="" className="gh-dawn" /></span>
          </div>
        </div>
      </div>
      <div aria-hidden className="gh-roof"><Eave eager={eager} /></div>
      <div aria-hidden className="gh-near">
        <Row eager={eager} />
        <Row eager={eager} />
        <Row eager={eager} />
        <span className="gh-dawn gh-near-dawn" />
        <span className="gh-under-words" />
      </div>
      <div className="gh-words">{words}</div>
      <img src={ART.petals[1]} width={96} height={96} alt="" aria-hidden className="gh-falling" />
      {film && (
        <div aria-hidden className="gh-curtain">
          <Side side="left" />
          <Side side="right" />
        </div>
      )}
      {film && <Drift count={3} />}
    </>
  );
}
