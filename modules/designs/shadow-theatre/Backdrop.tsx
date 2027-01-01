/* Hidden on phones, where neither picture is fetched. */

/** Tablets and computers: the dark timber of the theatre at both sides of the invitation's column, with the lamp's light falling along it. */
export function ShadowTheatreBackdrop() {
  return (
    <span className="absolute inset-0 hidden overflow-hidden min-[481px]:block" style={{ background: "#17110F" }}>
      <span className="absolute inset-0" style={{ background: "url(/templates/shadow-theatre/timber.webp) 50% 0 / 520px" }} />
      <span className="absolute inset-0" style={{ background: "radial-gradient(44% 78% at 50% 46%, rgb(244 160 70 / 42%), rgb(200 96 30 / 16%) 52%, transparent 78%), linear-gradient(90deg, rgb(10 6 5 / 88%), transparent 38% 62%, rgb(10 6 5 / 88%))" }} />
    </span>
  );
}
