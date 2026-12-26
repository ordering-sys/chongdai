/** The silk carried on past both sides of the column, in case a scene is narrower than the window. Hidden on phones, so it is never fetched there. */
export function ScarletPromiseBackdrop() {
  return <span className="sp-beyond absolute inset-0 hidden min-[481px]:block" />;
}
