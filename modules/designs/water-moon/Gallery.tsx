"use client";
/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */

import { useCallback, useEffect, useRef, useState, type CSSProperties, type TouchEvent } from "react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { clamp, drawn, ease, going, viewOf, wind } from "./film";
import { Lantern } from "./Flame";
import { ChevronIcon, PauseIcon, PlayIcon, ReplayIcon } from "./icons";
import { ART } from "./palette";
import { Photo, useNumerals, usePhotographs } from "./Photographs";
import { whileSeen } from "./quiet";
import { playReel } from "./reel";
import { River } from "./River";
import { Label } from "./text";

const WORDS = {
  km: { play: "លេងរូបភាព", pause: "ផ្អាក", prev: "រូបមុន", next: "រូបបន្ទាប់", replay: "លេងម្តងទៀត", group: "ការលេងរូបភាព", pick: "ជ្រើសរើសរូបភាព", all: "រូបភាពទាំងអស់", photo: "រូបភាព", of: "នៃ" },
  en: { play: "Play photos", pause: "Pause", prev: "Previous photo", next: "Next photo", replay: "Play again", group: "Photo playback", pick: "Choose a photo", all: "All photos", photo: "Photo", of: "of" },
};

/** The shape a photograph is printed in: its own, so nothing is cut away. */
const shape = (img: HTMLImageElement) => clamp(img.naturalWidth / (img.naturalHeight || 1), 0.45, 2.4);

/** A ferry's whole way: 0 to 1 it comes in close by from the left, at 1 it lies at the berth, 1 to 2 it leaves for the far bank, getting smaller towards the horizon. */
const WAY = drawn((at) => {
  const v = at * 2;
  if (v <= 1) { const off = 1 - ease(0, 1, v); return { opacity: v < 0.01 ? 0 : 1, transform: `translate3d(${(off * -122).toFixed(2)}%, 0, 0) scale(${(1 + off * 0.24).toFixed(4)})` }; }
  const q = ease(0, 1, v - 1);
  return { opacity: 1 - ease(0.72, 1, v - 1), transform: `translate3d(${(q * 21).toFixed(2)}%, 0, 0) scale(${(1 - q * 0.82).toFixed(4)})` };
}, 80);

/** The photograph moves a little inside its frame as its boat comes and goes, and is whole while it lies at the berth. */
const DRIFT = drawn((at) => { const d = at * 2 - 1; return { transform: `scale(${(1 + d * d * 0.14).toFixed(4)})` }; }, 40);
/** The stretch of scroll between two photographs in which one boat relieves the other; before and after it a photograph lies still. */
const FROM = 0.26, TO = 0.76;

/**
 * "The Moon Ferry": each photograph stands upright under the canopy of a small wooden boat. The page
 * holds still here while one boat leaves for the far bank and the next slides in close by, its wake
 * between them, and the river goes by behind them all the while. The scroll moves it, down and back up,
 * and it also plays by itself by moving the scroll (./reel.ts). A guest can tap a number, swipe, use the
 * buttons, pause it or open a print; their hand always comes first.
 *
 * With less motion nothing is held and nothing plays: the boat is moored, the buttons change its
 * photograph at once, and all the photographs also lie in a plain grid. One photograph is one moored boat.
 */
export function Gallery() {
  const { shots, enlarge } = usePhotographs();
  const { km, num } = useNumerals();
  const w = km ? WORDS.km : WORDS.en;
  const n = shots.length, reduced = useReducedMotion(), many = n > 1, film = many && !reduced;
  const box = useRef<HTMLElement>(null), stage = useRef<HTMLDivElement>(null), reel = useRef<ReturnType<typeof playReel>>(null);
  const known = useRef<Record<string, number>>({}), touch = useRef<[number, number] | null>(null), paused = useRef(false);
  /** The photograph at the berth, and the one on its way in or out while both are on the water. */
  const [now, setNow] = useState<{ index: number; other: number | null }>({ index: 0, other: null });
  const [playing, setPlaying] = useState(true);
  /** Said aloud only for a photograph the guest chose, never for one that came by itself. */
  const [said, setSaid] = useState("");
  const [shapes, setShapes] = useState<Record<string, number>>({});
  const know = useCallback((id: string, r: number) => { known.current[id] = r; setShapes((all) => (all[id] === r ? all : { ...all, [id]: r })); }, []);
  // The host may take photographs out in the editor while this is on screen.
  const index = Math.min(now.index, Math.max(0, n - 1)), other = now.other !== null && now.other < n ? now.other : null;

  // The camera comes nearer as the river comes up and draws back as it leaves.
  useEffect(() => {
    const el = box.current;
    if (!el || reduced) return;
    const berth = wind(el.querySelector(".wm-berth"), [{ transform: "scale(0.5)" }, { transform: "none", offset: 0.5 }, { transform: "scale(1.16)" }]);
    // The river goes by behind the boat, from one end of the photographs to the other.
    const water = wind(el.querySelector(".wm-river-set"), [{ transform: "translate3d(7%, 0, 0)" }, { transform: "translate3d(-7%, 0, 0)" }]);
    let screen = 0.4;
    const stop = going(el, { from: 1, to: 0 }, {
      lag: 70,
      measure: () => { const view = viewOf(el); screen = view / (view + el.getBoundingClientRect().height); },
      draw: (at) => { berth.to(ease(0, screen, at) / 2 + ease(1 - screen, 1, at) / 2); water.to(at); },
    });
    return () => { stop(); berth.end(); water.end(); };
  }, [reduced]);

  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    return whileSeen(el, (seen) => el.toggleAttribute("data-live", seen));
  }, []);

  const ids = shots.map((s) => s.id).join();
  useEffect(() => {
    const el = box.current;
    if (!el || !film) return;
    const names = ids.split(","), ferries = [...el.querySelectorAll(".wm-ferry")];
    const boats = ferries.map((f) => [wind(f, WAY), wind(f.querySelector(".wm-drift"), DRIFT)]), wake = wind(el.querySelector(".wm-track"), [{ opacity: 0, transform: "scaleX(0.1)" }, { opacity: 0.45, transform: "scaleX(0.8)", offset: 0.5 }, { opacity: 0, transform: "none" }]);
    let last = "";
    const player = (reel.current = playReel(el, names.length, {
      // A preview in a frame of our own never plays by itself either.
      paused: () => paused.current || window.parent !== window,
      ready: (i) => names[i] in known.current,
      draw: (at) => {
        const a = Math.min(names.length - 2, Math.floor(at)), t = clamp((at - a - FROM) / (TO - FROM));
        boats.forEach((b, i) => b.forEach((f) => f.to((i <= a ? (i === a ? 1 + t : 2) : i === a + 1 ? t : 0) / 2)));
        wake.to(t);
        const next = t > 0.5 ? a + 1 : a, other = t > 0 && t < 1 ? (next === a ? a + 1 : a) : null, key = `${next} ${other}`;
        if (key !== last) { last = key; setNow({ index: next, other }); }
      },
    }));
    return () => { player.end(); reel.current = null; for (const f of [...boats.flat(), wake]) f.end(); };
  }, [film, ids]);

  const choose = (to: number) => {
    if (to < 0 || to >= n) return;
    setSaid(`${w.photo} ${num(to + 1)} ${w.of} ${num(n)}`);
    if (reel.current) reel.current.go(to);
    else setNow({ index: to, other: null });
  };
  const last = index === n - 1, runs = playing && !last;
  const playOrPause = () => {
    const go = last || !playing;
    paused.current = !go;
    setPlaying(go);
    if (last) reel.current?.go(0);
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
  return (
    <section ref={box} id="wm-gallery" aria-labelledby="wm-gallery-title" className="wm-photos" data-one={!many || undefined} data-film={film || undefined} style={{ "--steps": (n - 1) * (n > 8 ? 0.6 : 0.85) } as CSSProperties}>
      <div ref={stage} className="wm-stage" {...swipe}>
        <div className="wm-cam"><River scene="river" /></div>
        <span aria-hidden className="wm-dim" />
        <Label id="wm-gallery-title" km="អនុស្សាវរីយ៍" en="Moments" />
        <div className="wm-berth">
          <i aria-hidden className="wm-track" />
          {shots.map((s, i) => {
            const here = i === index || i === other;
            return (
              <div key={s.id} className="wm-ferry" data-state={i === index ? "on" : i === other ? "off" : undefined} inert={!here} style={{ "--r": shapes[s.id] ?? 0.8 } as CSSProperties}>
                <div className="wm-boat">
                  <i aria-hidden className="wm-hull-light" />
                  <img src={ART.hull} width={1300} height={260} alt="" loading="lazy" className="wm-hull" />
                  <span aria-hidden className="wm-post" data-side="left" /><span aria-hidden className="wm-post" data-side="right" />
                  <button type="button" onClick={() => enlarge(i)} className="wm-print">
                    <span className="wm-drift"><Photo sync src={s.src} alt={s.alt} onReady={(img) => know(s.id, img ? shape(img) : 0.8)} eager={i > 0 && (i === index || i === index + 1)} /></span>
                  </button>
                  <img src={ART.roof} width={1000} height={200} alt="" loading="lazy" className="wm-roof" />
                  <img src={ART.hull} width={1300} height={260} alt="" loading="lazy" className="wm-hull wm-hull-near" />
                  <span aria-hidden className="wm-prow" data-side="left"><Lantern lazy beat={i * 0.7} /></span>
                  <span aria-hidden className="wm-prow" data-side="right"><Lantern lazy beat={i * 0.7 + 1.1} /></span>
                </div>
              </div>
            );
          })}
        </div>
        {many && (
          <div className="wm-helm">
            <div role="group" aria-label={w.group} className="wm-reel-controls">
              <button type="button" onClick={() => choose(index - 1)} aria-disabled={index === 0} aria-label={w.prev}><ChevronIcon dir="left" size={20} /></button>
              {film && (
                <button type="button" onClick={playOrPause} aria-label={runs ? w.pause : last ? w.replay : w.play} className="wm-reel-play">
                  {runs ? <PauseIcon size={20} /> : last ? <ReplayIcon size={20} /> : <PlayIcon size={20} />}
                </button>
              )}
              <button type="button" onClick={() => choose(index + 1)} aria-disabled={index === n - 1} aria-label={w.next}><ChevronIcon dir="right" size={20} /></button>
              <p className="lang-both">{num(index + 1)} / {num(n)}</p>
            </div>
            <ol aria-label={w.pick} className="wm-berths">
              {shots.map((s, i) => <li key={s.id}><button type="button" onClick={() => choose(i)} aria-current={i === index || undefined} data-lit={i < index || undefined} aria-label={`${w.photo} ${num(i + 1)}`}><span className="lang-both">{num(i + 1)}</span></button></li>)}
            </ol>
            <p aria-live="polite" className="lang-both sr-only">{said}</p>
          </div>
        )}
      </div>
      {many && reduced && (
        <ul aria-label={w.all} className="wm-grid">
          {shots.map((s, i) => <li key={s.id}><button type="button" onClick={() => enlarge(i)}><Photo src={s.src} alt={s.alt} /></button></li>)}
        </ul>
      )}
    </section>
  );
}
