import { ease, held, mix } from "./film";
import { spend } from "./trip";

/** While the arch's lower line travels, and when the letter lies over everything (in screens of scroll; the letter's place is in scene.css). */
const LEAVES = 0.08, LANDS = 0.6, COVERED = 1.2;
/** "The gold thread": two lights run up the arch and meet over the portrait, once at the top after a whole trip (ms). */
const THREAD = 650;

/**
 * From the portrait to the letter. The guest comes nearer to the arch while its lower line
 * leaves it, grows into the letter's top edge and lands just as the paper rises to meet it.
 * At 0 everything stands where the opening left it. Returns how to stop it.
 */
export function heroFilm(reel: HTMLElement, stage: HTMLElement) {
  const part = (name: string) => stage.querySelector<HTMLElement>(name)!;
  const sill = part(".rf-sill"), arch = part(".rf-arch"), inner = part(".rf-arch-in"), foot = part(".rf-foot"), light = part(".rf-light");
  const words = [...stage.querySelectorAll<HTMLElement>(".rf-first-words")], lights = [...stage.querySelectorAll<SVGPathElement>(".rf-thread path")];
  const letter = reel.parentElement?.querySelector<HTMLElement>(".rf-letter"), edge = letter?.querySelector<HTMLElement>(".rf-letter-edge");
  let home = { x: 0, y: 0, w: 1, h: 1 }, target = { x: 0, y: 0, w: 1, h: 6 }, high = 1, below = 0, moved = false;
  let thread: Animation[] = [];
  const plain = (el?: HTMLElement | null) => { for (const name of ["width", "height", "transform", "visibility"]) el?.style.setProperty(name, ""); };

  const stop = held(reel, stage, {
    measure: () => {
      plain(sill); plain(edge);
      const box = stage.getBoundingClientRect(), slot = arch.offsetParent as HTMLElement, first = slot.offsetParent as HTMLElement, t = edge?.getBoundingClientRect(), paper = letter?.getBoundingClientRect();
      const zoom = box.height / (stage.offsetHeight || 1);
      // Without transforms: the arch may still be coming to rest after the doors (it hangs by its middle).
      home = { x: first.offsetLeft + slot.offsetLeft + arch.offsetLeft - arch.offsetWidth / 2 + sill.offsetLeft, y: first.offsetTop + slot.offsetTop + arch.offsetTop - arch.offsetHeight / 2 + sill.offsetTop, w: sill.offsetWidth, h: sill.offsetHeight };
      if (t && paper) target = { x: (t.left - box.left) / zoom, y: (t.top - paper.top) / zoom, w: t.width / zoom, h: t.height / zoom };
      high = stage.offsetHeight;
      if (paper) below = (paper.top - reel.getBoundingClientRect().top) / zoom;
      moved = false;
    },
    draw: (at, goal) => {
      const go = ease(LEAVES, LANDS, at), away = go > 0 && go < 1 && edge;
      if (moved && !away) { plain(sill); plain(edge); }
      moved = !!away;
      if (away) {
        const y = mix(home.y, below - goal * high + target.y, go), h = mix(home.h, target.h, go);
        sill.style.width = `${mix(home.w, target.w, go).toFixed(1)}px`;
        sill.style.height = `${h.toFixed(1)}px`;
        sill.style.transform = `translate3d(${(mix(home.x, target.x, go) - home.x).toFixed(1)}px, ${(y - home.y - home.h + h).toFixed(1)}px, 0)`;
        sill.style.visibility = "";
        edge.style.visibility = "hidden";
      } else if (edge) {
        sill.style.visibility = go > 0 ? "hidden" : "";
        edge.style.visibility = go > 0 ? "" : "hidden";
      }
      const near = ease(0, COVERED, at), gone = 1 - ease(0.7, COVERED, at);
      inner.style.transform = `translate3d(0, ${(-near * high * 0.03).toFixed(1)}px, 0) scale(${mix(1, 1.13, near).toFixed(4)})`;
      inner.style.opacity = `${gone}`;
      foot.style.transform = `translate3d(${(near * 34).toFixed(1)}px, ${(ease(0, 1, at) * high * 0.1).toFixed(1)}px, 0) scale(${mix(1, 1.24, near).toFixed(4)})`;
      foot.style.opacity = `${gone}`;
      light.style.opacity = `${gone}`;
      for (const el of words) el.style.opacity = `${1 - ease(0.1, 0.34, at)}`;
      arch.style.visibility = at > COVERED ? "hidden" : "";
      if (at < 0.01 && spend(stage)) thread = lights.map((p) => p.animate([
        { strokeDashoffset: 0.16, opacity: 1 }, { strokeDashoffset: -0.84, opacity: 1, offset: 0.72 }, { strokeDashoffset: -0.88, opacity: 0 },
      ], { duration: THREAD, easing: "ease-in-out" }));
    },
  });
  return () => { stop(); for (const a of thread) a.cancel(); for (const el of [sill, arch, inner, foot, light, edge, ...words]) el?.removeAttribute("style"); };
}
