import { MEADOW } from "./palette";

/** Tablets and computers: the wide meadow at both sides of the invitation's column, quiet and still. Its light follows the page's (Sky.tsx finds `data-bw-around`). Phones never fetch it. */
export function ButterflyWaltzBackdrop() {
  return (
    <span className="absolute inset-0 hidden overflow-hidden min-[481px]:block" style={{ background: "#D8EFE8" }}>
      {(["morning", "midday", "golden"] as const).map((of) => (
        <picture key={of} data-bw-around={of} className="absolute inset-0" style={of === "morning" ? undefined : { opacity: 0 }}>
          <source media="(min-width: 481px)" srcSet={MEADOW[of].wide} />
          <img src="data:image/gif;base64,R0lGODlhAQABAAAAACw=" alt="" className="absolute inset-0 size-full object-cover" />
        </picture>
      ))}
      <span className="absolute inset-0" style={{ background: "linear-gradient(90deg, rgb(255 248 227 / 18%), rgb(255 248 227 / 62%) 36% 64%, rgb(255 248 227 / 18%))" }} />
    </span>
  );
}
