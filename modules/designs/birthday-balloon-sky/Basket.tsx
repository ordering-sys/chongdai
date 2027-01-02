/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */
import { ART } from "./palette";

/** One layer of the basket. All of them come from one camera, so their places (scene.css) belong together. */
const Piece = ({
  name,
  eager,
}: {
  name: "back" | "body" | "earl" | "earr" | "head" | "rail" | "eyel" | "eyer" | "paws" | "knot" | "loop";
  eager?: boolean;
}) => (
  <img
    src={ART[name]}
    alt=""
    className="bs-piece"
    data-piece={name}
    decoding="async"
    fetchPriority={eager ? "high" : undefined}
  />
);

/** The far side: the back rim and the two ropes that carry the basket. */
export const BasketBack = () => (
  <span aria-hidden className="bs-back">
    <Piece name="back" />
    <i className="bs-rope" data-side="left" />
    <i className="bs-rope" data-side="right" />
  </span>
);

/** The cloth rabbit, behind the rail. Its paws are on the rail's side (BasketFront). */
export const Rabbit = () => (
  <span aria-hidden className="bs-rabbit">
    <Piece name="body" />
    <span className="bs-rabbit-head">
      <Piece name="earl" />
      <Piece name="earr" />
      <Piece name="head" />
    </span>
  </span>
);

/** The near rail with its brass eyes, the rabbit's paws and the daisy under its satin knot. */
export const BasketFront = () => (
  <span aria-hidden className="bs-front">
    <Piece name="rail" eager />
    <Piece name="eyel" />
    <Piece name="eyer" />
    <Piece name="paws" />
    <img src={ART.daisy} alt="" className="bs-daisy" />
    <Piece name="knot" />
  </span>
);

/** The satin loop on its pin. */
export const Loop = () => (
  <span aria-hidden className="bs-loop">
    <Piece name="loop" />
  </span>
);

/** The scalloped mouth of the big balloon overhead. */
export const Canopy = () => (
  <span aria-hidden className="bs-canopy">
    <img src={ART.canopy} alt="" fetchPriority="high" />
  </span>
);
