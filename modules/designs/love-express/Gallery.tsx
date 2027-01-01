"use client";
/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */

import { useCallback, useEffect, useRef, useState, type CSSProperties, type TouchEvent } from "react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { drawn, ease, going, mix, sized, wind } from "./film";
import { ChevronIcon, PauseIcon, PlayIcon, ReplayIcon } from "./icons";
import { ART } from "./palette";
import { Photo, useNumerals, usePhotographs } from "./Photographs";
import { whileSeen } from "./quiet";
import { playReel } from "./reel";
import { Label } from "./text";

const WORDS = {
  km: { play: "លេងរូបភាព", pause: "ផ្អាក", prev: "រូបមុន", next: "រូបបន្ទាប់", replay: "លេងម្តងទៀត", group: "ការលេងរូបភាព", pick: "ជ្រើសរើសរូបភាព", all: "រូបភាពទាំងអស់", see: "មើលរូបភាពទី", photo: "រូបភាព", of: "នៃ" },
  en: { play: "Play photos", pause: "Pause", prev: "Previous photo", next: "Next photo", replay: "Play again", group: "Photo playback", pick: "Choose a photo", all: "All photos", see: "View photo", photo: "Photo", of: "of" },
};

/** The stretch of scroll between two windows in which the guest walks; before and after it they sit still. */
const FROM = 0.22, TO = 0.78, FINE = 32;
/** Where along the carriage the guest is at `at`, in windows. */
const walked = (at: number) => { const a = Math.floor(at); return a + ease(FROM, TO, at - a); };
/** How far they have stood back from the glass: most in the middle of a walk. */
const back = (at: number) => Math.sin(ease(FROM, TO, at - Math.floor(at)) * Math.PI);
/** The partition that passes when a far seat is chosen (ms): in, over the whole view, and out. */
const DOOR = 980;
/** The width of the veneer's picture (--lx-veneer in scene.css): after so much the grain begins again (px). */
const GRAIN = 420;

/**
 * "Window Seats": one long carriage wall, and every photograph has its own numbered window in it. The guest walks
 * from seat to seat: the wall goes by, the leather seat backs in front of it go by faster, and in the narrow panes
 * between the windows the country runs past. Playback and scroll both only move the scroll (./reel.ts), and its place
 * alone says where the guest stands, so it runs both ways and a stop is a still. The plan under it has one seat for
 * each photograph, in pairs along an aisle. A far seat is reached through a partition, never past all
 * the photographs between.
 *
 * With less motion nothing is held and nothing plays: the buttons change the window at once, and all the
 * photographs also lie in a plain grid. One photograph is one window, without a plan.
 */
export function Gallery() {
  const { shots, enlarge } = usePhotographs();
  const { km, num } = useNumerals();
  const w = km ? WORDS.km : WORDS.en;
  const n = shots.length, reduced = useReducedMotion(), many = n > 1, film = many && !reduced;
  const box = useRef<HTMLElement>(null), stage = useRef<HTMLDivElement>(null), reel = useRef<ReturnType<typeof playReel>>(null), door = useRef<HTMLSpanElement>(null), passing = useRef(0);
  const known = useRef(new Set<string>()), touch = useRef<[number, number] | null>(null), paused = useRef(false);
  const [now, setNow] = useState(0);
  const [playing, setPlaying] = useState(true);
  /** Said aloud only for a photograph the guest chose, never for one that came by itself. */
  const [said, setSaid] = useState("");
  const know = useCallback((id: string) => { known.current.add(id); }, []);
  // The host may take photographs out in the editor while this is on screen.
  const index = Math.min(now, Math.max(0, n - 1));

  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    return whileSeen(el, (seen) => el.toggleAttribute("data-live", seen));
  }, []);

  // The wall comes up to the guest as it arrives: the last step back in from the bridge.
  useEffect(() => {
    const el = box.current;
    if (!el || reduced) return;
    const set = wind(el.querySelector(".lx-room"), [{ transform: "scale(0.9)" }, { transform: "none" }]);
    const stop = going(el, { from: 1, to: 0, edge: "top" }, { lag: 70, draw: (at) => set.to(ease(0, 1, at)) });
    return () => { stop(); set.end(); };
  }, [reduced]);

  const ids = shots.map((s) => s.id).join();
  useEffect(() => {
    const el = box.current, view = stage.current;
    if (!el || !view || !film) return;
    const names = ids.split(","), legs = names.length - 1, wall = view.querySelector(".lx-wall"), veneer = view.querySelector(".lx-veneer"), seats = view.querySelector(".lx-seats"), first = view.querySelector<HTMLElement>(".lx-berth"), second = first?.nextElementSibling as HTMLElement | null, room = view.querySelector(".lx-aisle");
    if (!first || !second) return;
    let films: ReturnType<typeof wind>[] = [], at = 0, last = -1, step = 0;
    const grain = wind(veneer, [{ transform: "none" }, { transform: `translate3d(-${GRAIN}px, 0, 0)` }]);
    const place = () => { for (const f of films) f.to(at / legs); grain.to(((walked(at) * step) % GRAIN) / GRAIN); };
    const fit = sized([view, first], () => {
      for (const f of films) f.end();
      const steps = legs * FINE;
      step = second.offsetLeft - first.offsetLeft;
      films = [
        wind(wall, drawn((t) => ({ transform: `translate3d(${(-walked(t * legs) * step).toFixed(1)}px, 0, 0)` }), steps)),
        wind(seats, drawn((t) => ({ transform: `translate3d(${(-walked(t * legs) * step * 1.7).toFixed(1)}px, 0, 0)` }), steps)),
        wind(room, drawn((t) => { const b = back(t * legs); return { transform: `translate3d(0, ${(b * 7).toFixed(2)}px, 0) scale(${mix(1, 0.93, b).toFixed(4)})` }; }, steps)),
      ];
      place();
    });
    const player = (reel.current = playReel(el, names.length, {
      // A preview in a frame of our own never plays by itself either.
      paused: () => paused.current || window.parent !== window,
      ready: (i) => known.current.has(names[i]),
      draw: (to) => {
        at = to;
        place();
        const next = Math.round(to);
        if (next !== last) { last = next; setNow(next); }
      },
    }));
    return () => { player.end(); reel.current = null; fit(); for (const f of [...films, grain]) f.end(); };
  }, [film, ids]);
  useEffect(() => () => window.clearTimeout(passing.current), []);

  const choose = (to: number) => {
    if (to < 0 || to >= n) return;
    setSaid(`${w.photo} ${num(to + 1)} ${w.of} ${num(n)}`);
    if (!reel.current) return setNow(to);
    window.clearTimeout(passing.current);
    if (Math.abs(to - index) < 2) return reel.current.go(to);
    // Behind the partition the guest is set down two steps from the seat, and walks up to it.
    const way = to > index ? -1 : 1;
    door.current?.getAnimations().forEach((a) => a.cancel());
    door.current?.animate([{ transform: `translate3d(${way * -106}%, 0, 0)`, visibility: "visible" }, { transform: "none", offset: 0.4 }, { transform: "none", offset: 0.5 }, { transform: `translate3d(${way * 106}%, 0, 0)`, visibility: "visible" }], { duration: DOOR, easing: "cubic-bezier(0.45, 0, 0.3, 1)" });
    passing.current = window.setTimeout(() => reel.current?.jump(to), DOOR * 0.45);
  };
  const last = index === n - 1, runs = playing && !last;
  const playOrPause = () => {
    const go = last || !playing;
    paused.current = !go;
    setPlaying(go);
    if (last) choose(0);
    else if (go) reel.current?.now();
  };
  const swipe = many ? {
    onTouchStart: (e: TouchEvent) => { touch.current = e.touches.length === 1 ? [e.touches[0].clientX, e.touches[0].clientY] : null; },
    onTouchEnd: (e: TouchEvent) => {
      if (!touch.current) return;
      const x = e.changedTouches[0].clientX - touch.current[0], y = e.changedTouches[0].clientY - touch.current[1];
      touch.current = null;
      // On an enlarged page, sideways means looking around.
      if ((window.visualViewport?.scale ?? 1) < 1.05 && Math.abs(x) > 40 && Math.abs(x) > Math.abs(y) * 1.6) choose(index + (x < 0 ? 1 : -1));
    },
  } : {};
  const plan = many && n <= 12;
  return (
    <section ref={box} id="lx-gallery" aria-labelledby="lx-gallery-title" className="lx-photos" data-one={!many || undefined} data-film={film || undefined} data-plan={plan ? (n > 6 ? "wide" : "") : undefined} style={{ "--steps": (n - 1) * (n > 8 ? 0.6 : 0.85), "--at": index } as CSSProperties}>
      <div ref={stage} className="lx-stage" {...swipe}>
        <div className="lx-room">
          <div className="lx-aisle">
            <span aria-hidden className="lx-veneer" />
            <span aria-hidden className="lx-rack" />
            <ol className="lx-wall">
              {shots.map((s, i) => (
                <li key={s.id} className="lx-berth" aria-hidden={i !== index || undefined}>
                  <span className="lx-case">
                    <button type="button" tabIndex={i === index ? undefined : -1} onClick={() => enlarge(i)} className="lx-mount">
                      {Math.abs(i - index) < 3 && <Photo sync src={s.src} alt={s.alt} onReady={() => know(s.id)} eager={i > 0 && Math.abs(i - index) < 2} />}
                    </button>
                  </span>
                  <span aria-hidden className="lx-number lang-both">{num(i + 1)}</span>
                  {/* Between two windows: a narrow clear pane with the country going by, and a reading lamp. After the last one only the lamp. */}
                  {many && <span aria-hidden className="lx-pier" data-end={i === n - 1 || undefined}>{i < n - 1 && <span className="lx-pane"><i /></span>}<img src={ART.lamp} width={200} height={306} alt="" loading="lazy" /></span>}
                </li>
              ))}
            </ol>
          </div>
          <div aria-hidden className="lx-seats">{many && shots.map((s) => <i key={s.id} />)}{!many && <i />}</div>
        </div>
        <span ref={door} aria-hidden className="lx-partition" />
        <Label id="lx-gallery-title" km="អនុស្សាវរីយ៍" en="Moments" />
        {many && (
          <div className="lx-helm">
            {plan && (
              <ol aria-label={w.pick} className="lx-plan" style={{ "--rows": Math.ceil(n / 2) } as CSSProperties}>
                {shots.map((s, i) => <li key={s.id}><button type="button" onClick={() => choose(i)} aria-current={i === index || undefined} aria-label={`${w.see} ${num(i + 1)} ${w.of} ${num(n)}`}><span className="lang-both">{num(i + 1)}</span></button></li>)}
              </ol>
            )}
            {!plan && <p className="lx-reel-count lang-both">{num(index + 1)} / {num(n)}</p>}
            <div role="group" aria-label={w.group} className="lx-reel-controls">
              <button type="button" onClick={() => choose(index - 1)} aria-disabled={index === 0} aria-label={w.prev}><ChevronIcon dir="left" size={24} /></button>
              {film && <button type="button" onClick={playOrPause} aria-label={runs ? w.pause : last ? w.replay : w.play}>{runs ? <PauseIcon size={22} /> : last ? <ReplayIcon size={22} /> : <PlayIcon size={22} />}</button>}
              <button type="button" onClick={() => choose(index + 1)} aria-disabled={index === n - 1} aria-label={w.next}><ChevronIcon dir="right" size={24} /></button>
            </div>
            <p aria-live="polite" className="lang-both sr-only">{said}</p>
          </div>
        )}
      </div>
      {many && reduced && (
        <ul aria-label={w.all} className="lx-grid">
          {shots.map((s, i) => <li key={s.id}><button type="button" onClick={() => enlarge(i)}><Photo src={s.src} alt={s.alt} /></button></li>)}
        </ul>
      )}
    </section>
  );
}
