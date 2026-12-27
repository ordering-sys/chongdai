/**
 * The midnight palace: the sky, the arcade and its three steps, each its own picture (scene.css)
 * lying at its own distance (./palaceFilm.ts moves them apart as the camera goes in). The
 * night comes down over it while there is something to read.
 */
export function Palace() {
  return (
    <>
      <div className="sn-cam">
        {["sky", "hall", "step1", "step2", "step3"].map((part) => <span key={part} data-part={part} className="sn-plate"><i /></span>)}
        <span className="sn-inlay"><i /></span>
      </div>
      <span className="sn-moonlight" />
      <span className="sn-night" />
    </>
  );
}
