import { ART } from "./palette";

/** Tablets and computers: the carriage's panelling and its two side windows, quiet and still, at both sides of the invitation's column. Phones never fetch it. */
export function LoveExpressBackdrop() {
  return (
    <span className="absolute inset-0 hidden overflow-hidden min-[481px]:block" style={{ background: "#2c130f" }}>
      <picture className="absolute inset-0">
        <source media="(min-width: 481px)" srcSet={ART.around} />
        <img src="data:image/gif;base64,R0lGODlhAQABAAAAACw=" alt="" className="absolute inset-0 size-full object-cover" />
      </picture>
    </span>
  );
}
