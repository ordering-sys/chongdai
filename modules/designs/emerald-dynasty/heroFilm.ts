import { drift } from "./drift";
import { clamp, ease, held, mix } from "./film";

/** How long the first scene plays, in screens of scroll, before the letter comes up over it: `--len` of `.ed-first` in scene.css, and the letter's own way up. */
const RUN = 0.95, COVERED = RUN + 1;
/** How far the camera goes in, and how far away things are, both in distances to the portrait. */
const WAY = 0.21, COURT = 3.4, BOUGH = 0.3;

/** What the page does when the portrait has gone, and when the guest is back at it. */
export type Trip = { away: (gone: boolean) => void; home: () => void };

/**
 * The first scene's film: one camera going straight up to the portrait. Everything grows
 * around the middle of the photograph by how near it is, as it would to a guest walking in:
 * the ledge with all that stands on it, the courtyard far behind it hardly at all, and the
 * bough so fast that it goes by over the guest's shoulder. Petals come past. One reflection
 * leaves the portrait's gold bevel, runs down the front of the ledge and arrives on the first
 * line of the letter, which comes up over the stone. Backwards the camera draws back and the
 * light climbs onto the rim again. Returns how to stop it.
 */
export function heroFilm(reel: HTMLElement, stage: HTMLElement, trip: Trip) {
  const part = (name: string) => reel.querySelector<HTMLElement>(name)!;
  const court = part(".ed-court"), near = part(".ed-near"), bough = part(".ed-bough"), words = part(".ed-words"), glow = part(".ed-stage .ed-bevel > i"), ray = part(".ed-stage .ed-ray"), shade = part(".ed-shade"), arriving = part(".ed-letter-ray"), mount = part(".ed-mount");
  const petals = drift(stage);
  let wide = 0, high = 0, from = 0, screen = 0, letter = 0;
  /** From the middle of the photograph to the bough's own corner. */
  let aside = 0, above = 0;
  /** And down to where the courtyard's floor meets the ledge. */
  let floor = 0;
  let gone = false;

  const stop = held(reel, stage, {
    measure: () => {
      wide = mount.offsetWidth; high = mount.offsetHeight; screen = stage.offsetHeight;
      from = mount.offsetTop + high;
      letter = screen * 0.5;
      const middle = mount.offsetTop + high * 0.46, look = getComputedStyle(bough), size = parseFloat(look.scale) || 1;
      const [x = 0, y = 0] = look.translate.split(" ").map((v) => parseFloat(v) || 0);
      near.style.transformOrigin = `50% ${middle}px`;
      court.style.transformOrigin = `50% ${middle - court.offsetTop}px`;
      floor = court.offsetTop + court.offsetHeight - middle;
      aside = (bough.offsetLeft + bough.offsetWidth + x - stage.offsetWidth / 2) / size;
      above = (bough.offsetTop + y - middle) / size;
      petals.measure();
    },
    draw: (at) => {
      const walked = WAY * Math.sin(clamp(at / COVERED) * Math.PI * 0.5), grown = (away: number) => away / (away - walked);
      near.style.transform = `scale(${grown(1).toFixed(4)})`;
      // The floor keeps to the back of the ledge, which comes nearer faster than it does.
      court.style.transform = `translate3d(0, ${((grown(1) - grown(COURT)) * floor).toFixed(2)}px, 0) scale(${grown(COURT).toFixed(4)})`;
      const by = grown(BOUGH);
      bough.style.transform = `translate3d(${(by - 1) * aside}px, ${(by - 1) * above}px, 0) scale(${by.toFixed(4)})`;
      bough.style.opacity = `${1 - ease(0.45, 1.05, at)}`;
      // They sink with the ledge, and are gone before the tab bar would cut them.
      words.style.opacity = `${1 - ease(0.24, 0.62, at)}`;
      shade.style.opacity = `${ease(RUN, COVERED, at) * 0.6}`;
      petals.draw(at);

      // Down the left of the bevel and along its foot. It is on its way as soon as the page moves, and not there at rest.
      const side = clamp(at / 0.42), foot = clamp((at - 0.42) / 0.2);
      glow.style.opacity = `${Math.min(1, at * 14) * (1 - ease(0.52, 0.68, at))}`;
      glow.style.transform = `translate3d(${foot * wide * 0.5}px, ${side * high * 0.8}px, 0)`;
      // Then across the ledge, aslant.
      const down = clamp((at - 0.5) / 0.85);
      ray.style.opacity = `${ease(0.5, 0.66, at) * (1 - ease(1.2, 1.4, at))}`;
      ray.style.transform = `translate3d(0, ${from - 90 + down * (screen - from) * 1.05}px, 0) rotate(-13deg)`;
      // And over the letter's first lines.
      const read = clamp((at - RUN - 0.28) / 0.9);
      arriving.style.opacity = `${ease(RUN + 0.24, RUN + 0.4, at) * (1 - ease(RUN + 0.86, RUN + 1.2, at))}`;
      arriving.style.transform = `translate3d(0, ${mix(-150, letter, read)}px, 0) rotate(-13deg)`;

      if (!gone && at > COVERED - 0.02) trip.away((gone = true));
      else if (gone && at < 0.16) { trip.away((gone = false)); trip.home(); }
    },
    // Carried past the whole scene at once (a tab, End): it is just as far away.
    leave: () => { if (!gone && reel.getBoundingClientRect().bottom < 1) trip.away((gone = true)); },
  });
  return () => { stop(); for (const el of [court, near, bough, words, glow, ray, shade, arriving, ...petals.petals]) el.removeAttribute("style"); };
}
