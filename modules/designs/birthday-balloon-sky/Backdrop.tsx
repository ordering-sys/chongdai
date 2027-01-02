import { ART } from "./palette";

/** Tablets and computers: the same sky goes on at both sides of the invitation's column, quite still. Phones never fetch it. */
export function BalloonSkyBackdrop() {
  return (
    <span className="absolute inset-0 hidden overflow-hidden min-[481px]:block" style={{ background: "#BDE6FA" }}>
      <picture className="absolute inset-0">
        <source media="(min-width: 481px)" srcSet={ART.wide} />
        <img
          src="data:image/gif;base64,R0lGODlhAQABAAAAACw="
          alt=""
          className="absolute inset-0 size-full object-cover object-bottom"
        />
      </picture>
    </span>
  );
}
