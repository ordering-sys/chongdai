import { ART } from "./palette";

/** Tablets and computers: the ballroom's two side walls, quiet and still, at both sides of the invitation's column. Phones never fetch it. */
export function DecoSoireeBackdrop() {
  return (
    <span className="absolute inset-0 hidden overflow-hidden min-[481px]:block" style={{ background: "#111215" }}>
      <picture className="absolute inset-0">
        <source media="(min-width: 481px)" srcSet={ART.around} />
        <img src="data:image/gif;base64,R0lGODlhAQABAAAAACw=" alt="" className="absolute inset-0 size-full object-cover" />
      </picture>
    </span>
  );
}
