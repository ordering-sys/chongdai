import { ease, held, mix } from "./film";
import { spend } from "./trip";

/** While the rim travels, and when the letter lies over everything (in screens of scroll; the letter's place is in scene.css). */
const LEAVES = 0.08, LANDS = 0.56, COVERED = 1.3;
/** How far along the rim has cleared the flower. */
const PASSED = 0.42;
/** The glint on the flower's heart, once at the top after a whole trip. */
const GLINT = 600;

/**
 * From the portrait to the letter. The arch's lower rim comes away, grows a little, and
 * flattens into the rule along the top of the paper, just as the paper comes up to meet it. A
 * petal goes down the margin with it, and its shadow becomes the paper's. At 0 everything
 * stands just where the opening left it. Returns how to stop it.
 */
export function heroFilm(reel: HTMLElement, stage: HTMLElement) {
  const part = (name: string) => stage.querySelector<HTMLElement>(name)!;
  const rim = part(".gl-rim"), arch = part(".gl-arch"), foot = part(".gl-foot"), pane = part(".gl-pane"), gold = part(".gl-arch-gold"), behind = part(".gl-behind"), leaf = part(".gl-far-leaf"), morning = part(".gl-morning"), shine = part(".gl-shine");
  const petals = [...stage.querySelectorAll<HTMLElement>(".gl-foot-petal")], words = [...stage.querySelectorAll<HTMLElement>(".gl-first-words")];
  const letter = reel.parentElement?.querySelector<HTMLElement>(".gl-sheet"), rule = letter?.querySelector<HTMLElement>(".gl-letter-rule"), shadow = letter?.querySelector<HTMLElement>(".gl-sheet-shadow"), drift = letter?.querySelector<HTMLElement>(".gl-drift");
  let home = { x: 0, y: 0, w: 1, h: 1 }, target = { x: 0, y: 0, w: 1, h: 6 }, high = 1, below = 0, glint: Animation | undefined;

  let moved = false;
  const plain = (el?: HTMLElement | null) => { if (el) for (const name of ["width", "height", "border-image-width", "transform", "visibility"]) el.style.setProperty(name, ""); };

  const stop = held(reel, stage, {
    lag: 90,
    measure: () => {
      plain(rim); plain(rule);
      const box = stage.getBoundingClientRect(), r = rim.getBoundingClientRect(), t = rule?.getBoundingClientRect(), paper = letter?.getBoundingClientRect();
      const zoom = box.height / (stage.offsetHeight || 1);
      home = { x: (r.left - box.left) / zoom, y: (r.top - box.top) / zoom, w: r.width / zoom, h: r.height / zoom };
      if (t && paper) target = { x: (t.left - box.left) / zoom, y: (t.top - paper.top) / zoom, w: t.width / zoom, h: t.height / zoom };
      high = stage.offsetHeight;
      if (paper) below = (paper.top - reel.getBoundingClientRect().top) / zoom;
    },
    draw: (at, goal) => {
      const go = ease(LEAVES, LANDS, at), away = go > 0 && go < 1 && rule;
      if (away || moved) { plain(rim); plain(rule); }
      moved = !!away;
      if (away) {
        // One piece of gold, drawn by the arch until it has cleared the flower and by the letter from there on, above the paper.
        const rest = below - goal * high + target.y, mine = go < PASSED, el = mine ? rim : rule;
        const x = mix(home.x, target.x, go), y = mix(home.y, rest, go);
        const h = mix(home.h, target.h, ease(0.32, 1, go)) * (1 + 0.3 * Math.sin(Math.PI * ease(0, 0.7, go)));
        el.style.width = `${mix(home.w, target.w, go).toFixed(1)}px`;
        el.style.height = `${h.toFixed(1)}px`;
        el.style.borderImageWidth = `0 ${mix(home.w * 0.105, 9.6, go).toFixed(1)}px`;
        el.style.transform = `translate3d(${(x - (mine ? home.x : target.x)).toFixed(1)}px, ${(y - (mine ? home.y : rest)).toFixed(1)}px, 0)`;
        (mine ? rule : rim).style.visibility = "hidden";
      } else if (rule) {
        rim.style.visibility = go > 0 ? "hidden" : "";
        rule.style.visibility = go > 0 ? "" : "hidden";
      }
      if (shadow) shadow.style.opacity = `${ease(0.3, 1.05, at)}`;
      if (drift) { const d = 1 - ease(0.1, 1.2, at); drift.style.transform = `translate3d(${(-d * 46).toFixed(1)}px, ${(-d * high * 0.34).toFixed(1)}px, 0) rotate(${(62 + d * 118).toFixed(1)}deg)`; drift.style.opacity = `${ease(0.06, 0.3, at)}`; }
      const back = ease(0.3, COVERED, at), up = -back * high * 0.05;
      for (const el of [pane, gold, behind]) { el.style.translate = `0 ${up.toFixed(1)}px`; el.style.opacity = `${1 - ease(0.72, COVERED, at)}`; }
      foot.style.transform = `translate3d(0, ${(ease(0, 1.1, at) * high * 0.12).toFixed(1)}px, 0) scale(${mix(1, 1.16, back).toFixed(4)})`;
      foot.style.opacity = `${1 - ease(0.8, COVERED, at)}`;
      // (The right petal is the left one, mirrored: the same way out for both.)
      const parted = ease(0, 1, at);
      for (const p of petals) p.style.transform = `translate3d(${(-parted * 60).toFixed(1)}px, ${(parted * 26).toFixed(1)}px, 0) rotate(${(-parted * 16).toFixed(2)}deg)`;
      leaf.style.transform = `translate3d(${(-back * 60).toFixed(1)}px, ${(back * 60).toFixed(1)}px, 0) rotate(${(-back * 9).toFixed(2)}deg)`;
      // By the time the scene leaves, its ground is the page's.
      morning.style.opacity = `${1 - ease(0.7, 1.25, at)}`;
      words.forEach((el) => { el.style.opacity = `${1 - ease(0.08, 0.26, at)}`; });
      arch.style.visibility = at > COVERED ? "hidden" : "";
      if (at < 0.01 && spend(stage)) glint = shine.animate([{ opacity: 1, backgroundPosition: "130% 0" }, { opacity: 1, backgroundPosition: "-30% 0" }], { duration: GLINT, easing: "ease-in-out" });
    },
  });
  return () => { stop(); glint?.cancel(); for (const el of [rim, arch, foot, pane, gold, behind, leaf, morning, rule, shadow, drift, ...petals, ...words]) el?.removeAttribute("style"); };
}
