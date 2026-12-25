import { DEGREES } from "./detents";

/**
 * Turns the engraved ring of a dial: `place` in photographs, `spin` in degrees more. Its
 * picture has eight equal parts and was lit from the upper left, so two copies an eighth
 * apart are cross-faded as it turns: the carving moves and the light stays where it is. The
 * numbers stay upright.
 */
export function ringOf(dial: HTMLElement) {
  const [under, over] = dial.querySelectorAll<HTMLElement>(".ed-dial-ring > img");
  const detents = [...dial.querySelectorAll<HTMLElement>(".ed-detent")];
  return (place: number, spin = 0) => {
    const angle = place * DEGREES + spin, part = ((angle % DEGREES) + DEGREES) % DEGREES;
    under.style.transform = `rotate(${part}deg)`;
    over.style.transform = `rotate(${part - DEGREES}deg)`;
    over.style.opacity = `${part / DEGREES}`;
    detents.forEach((d, s) => {
      const here = angle - s * DEGREES;
      d.style.transform = `rotate(${here}deg)`;
      (d.firstElementChild as HTMLElement).style.transform = `rotate(${-here}deg)`;
    });
  };
}
