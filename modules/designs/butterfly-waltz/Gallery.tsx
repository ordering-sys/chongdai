"use client";
/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */

import { useCallback, useEffect, useRef, useState, type CSSProperties, type TouchEvent } from "react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { clamp, drawn, ease, going, mix, sized, viewOf, wind } from "./film";
import { ChevronIcon, PauseIcon, PlayIcon, ReplayIcon } from "./icons";
import { ART } from "./palette";
import { Photo, useNumerals, usePhotographs } from "./Photographs";
import { whileSeen } from "./quiet";
import { playReel } from "./reel";
import { Label } from "./text";

const WORDS = {
  km: { play: "លេងរូបភាព", pause: "ផ្អាក", prev: "រូបមុន", next: "រូបបន្ទាប់", replay: "លេងម្តងទៀត", group: "ការលេងរូបភាព", pick: "ជ្រើសរើសរូបភាព", all: "រូបភាពទាំងអស់", photo: "រូបភាព", of: "នៃ" },
  en: { play: "Play photos", pause: "Pause", prev: "Previous photo", next: "Next photo", replay: "Play again", group: "Photo playback", pick: "Choose a photo", all: "All photos", photo: "Photo", of: "of" },
};

/** The shape a photograph is printed in: its own, so nothing is cut away. */
const shape = (img: HTMLImageElement) => clamp(img.naturalWidth / (img.naturalHeight || 1), 0.45, 2.4);

/** The stretch of scroll between two photographs in which the wings close and unfold; before and after it a photograph stands clear. */
const FROM = 0.26, TO = 0.74;
/** How far the wings are closed at `t`: open, shut at the very middle, open again. They wait a moment while shut. */
const SHUT = (t: number) => (t < 0.5 ? ease(0, 0.46, t) : 1 - ease(0.54, 1, t));
/** Closed by `c`: how far a wing has turned up from its natural spread (degrees), and how flat it lies (the wings are seen from the front when they are open). */
const turned = (c: number) => mix(-5, 80, c), flat = (c: number) => mix(0.42, 1, ease(0, 0.45, c));
const WING = drawn((c) => ({ transform: `scaleY(${flat(c).toFixed(4)}) rotate(${turned(c).toFixed(2)}deg)` }), 60);
/** The wing's upper edge stands this far over level in its picture (degrees). */
const EDGE = 12.5;

/**
 * The same moment's view between the two wings: a fan from their root, in the pixels of a mount `w` by `h` whose
 * root lies `below` its lower edge. Its sides always run under the wings' upper edges, so a photograph is
 * only ever uncovered or covered by a wing.
 */
function between(w: number, h: number, below: number) {
  const reach = (w + h) * 2, x = w / 2, y = h + below;
  return drawn((c) => {
    const up = ((EDGE + turned(c)) * Math.PI) / 180, edge = Math.atan2(Math.cos(up), flat(c) * Math.sin(up)), half = Math.max(0, edge + 0.05 * (1 - ease(0.6, 1, c)));
    const at = (k: number) => `${(x + Math.sin(half * k) * reach).toFixed(1)}px ${(y - Math.cos(half * k) * reach).toFixed(1)}px`;
    return { clipPath: `polygon(${x}px ${y}px, ${[-1, -0.5, 0, 0.5, 1].map(at).join(", ")})` };
  }, 60);
}

/**
 * The "Butterfly Wing Album": each photograph stands whole on a paper mount, and two enormous translucent wings lie
 * open at its foot. To change it they rise and close over the picture, glow with the light behind them, and
 * unfold again from the next one. Each picture has one owner: playback and scroll both only move the
 * scroll (./reel.ts), and its place alone gives the wings, the view between them, the number and the photograph
 * that opens. A guest can tap a number, swipe, use the buttons, pause it or open a print; their hand
 * always comes first.
 *
 * With less motion nothing is held and nothing plays: the buttons change the photograph at once, and all
 * the photographs also lie in a plain grid. One photograph is one still print with the wings open under it.
 */
export function Gallery() {
  const { shots, enlarge } = usePhotographs();
  const { km, num } = useNumerals();
  const w = km ? WORDS.km : WORDS.en;
  const n = shots.length, reduced = useReducedMotion(), many = n > 1, film = many && !reduced;
  const box = useRef<HTMLElement>(null), stage = useRef<HTMLDivElement>(null), screen = useRef<HTMLDivElement>(null), reel = useRef<ReturnType<typeof playReel>>(null);
  const known = useRef<Record<string, number>>({}), touch = useRef<[number, number] | null>(null), paused = useRef(false);
  /** The photograph that counts as shown, and the other one while the wing is between them. */
  const [now, setNow] = useState<{ index: number; other: number | null }>({ index: 0, other: null });
  const [playing, setPlaying] = useState(true);
  /** Said aloud only for a photograph the guest chose, never for one that came by itself. */
  const [said, setSaid] = useState("");
  const [shapes, setShapes] = useState<Record<string, number>>({});
  const know = useCallback((id: string, r: number) => { known.current[id] = r; setShapes((all) => (all[id] === r ? all : { ...all, [id]: r })); }, []);
  // The host may take photographs out in the editor while this is on screen.
  const index = Math.min(now.index, Math.max(0, n - 1)), other = now.other !== null && now.other < n ? now.other : null;

  // The mount comes up to the guest and goes on past.
  useEffect(() => {
    const el = box.current;
    if (!el || reduced) return;
    const set = wind(el.querySelector(".bw-play"), [{ transform: "scale(0.84)" }, { transform: "none", offset: 0.5 }, { transform: "scale(1.06)" }]);
    let screens = 0.4;
    const stop = going(el, { from: 1, to: 0 }, {
      lag: 70,
      measure: () => { const view = viewOf(el); screens = view / (view + el.getBoundingClientRect().height); },
      draw: (at) => set.to(ease(0, screens, at) / 2 + ease(1 - screens, 1, at) / 2),
    });
    return () => { stop(); set.end(); };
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
    const names = ids.split(","), view = screen.current, prints = [...el.querySelectorAll<HTMLElement>(".bw-scene")];
    if (!view) return;
    const wings = [...el.querySelectorAll(".bw-album-wing > span")].map((w) => wind(w, WING)), glow = wind(el.querySelector(".bw-glow"), [{ opacity: 0 }, { opacity: 0.2, offset: 0.5 }, { opacity: 1 }]);
    let cuts: ReturnType<typeof wind>[] = [], a = 0, t = 0, last = "";
    const place = () => {
      const c = SHUT(t), on = t >= 0.5 ? a + 1 : a;
      // Only one photograph is ever between the wings; they change places while the wings are shut.
      cuts.forEach((cut, i) => cut.to(i === on ? c : 1));
      for (const w of wings) w.to(c);
      glow.to(c);
    };
    // The view is in pixels, so a turned phone or another language's heading gives it a new one.
    const fit = sized([view], () => { for (const c of cuts) c.end(); const look = between(view.offsetWidth, view.offsetHeight, parseFloat(getComputedStyle(view).getPropertyValue("--below")) || 0); cuts = prints.map((p) => wind(p, look)); place(); });
    const player = (reel.current = playReel(el, names.length, {
      // A preview in a frame of our own never plays by itself either.
      paused: () => paused.current || window.parent !== window,
      ready: (i) => names[i] in known.current,
      draw: (at) => {
        a = Math.min(names.length - 2, Math.floor(at));
        t = clamp((at - a - FROM) / (TO - FROM));
        place();
        // From the very middle on, the coming photograph is the one that is counted and opened.
        const next = t >= 0.5 ? a + 1 : a, other = t > 0 && t < 1 ? (next === a ? a + 1 : a) : null, key = `${next} ${other}`;
        if (key !== last) { last = key; setNow({ index: next, other }); }
      },
    }));
    return () => { player.end(); reel.current = null; fit(); for (const f of [...cuts, ...wings, glow]) f.end(); };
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
    <section ref={box} id="bw-gallery" aria-labelledby="bw-gallery-title" className="bw-photos" data-one={!many || undefined} data-film={film || undefined} style={{ "--steps": (n - 1) * (n > 8 ? 0.6 : 0.85) } as CSSProperties}>
      <div ref={stage} className="bw-stage" {...swipe}>
        <Label id="bw-gallery-title" km="អនុស្សាវរីយ៍" en="Moments" />
        <div className="bw-play">
          <div ref={screen} className="bw-screen">
            {/* One button for the screen: it always opens the photograph that is counted as shown. */}
            <button type="button" onClick={() => enlarge(index)} className="bw-open">
              {shots.map((s, i) => (
                <span key={s.id} className="bw-scene" data-state={i === index ? "on" : i === other ? "off" : undefined} aria-hidden={i !== index || undefined} style={{ "--r": shapes[s.id] ?? 0.8 } as CSSProperties}>
                  <span className="bw-print">{Math.abs(i - index) < 3 && <Photo sync src={s.src} alt={i === index ? s.alt : ""} onReady={(img) => know(s.id, img ? shape(img) : 0.8)} eager={i > 0 && (i === index || i === index + 1)} />}</span>
                </span>
              ))}
            </button>
          </div>
          <span aria-hidden className="bw-glow" />
          <span aria-hidden className="bw-album">
            {(["left", "right"] as const).map((side) => <span key={side} className="bw-album-wing" data-side={side}><span><img src={ART.album} width={980} height={995} alt="" loading="lazy" /></span></span>)}
          </span>
        </div>
        {many && (
          <div className="bw-helm">
            {/* One paper butterfly for each photograph, on a climbing stem. Too many for the width: a number instead. */}
            {n <= 8 && (
              <ol aria-label={w.pick} className="bw-perch">
                <svg aria-hidden viewBox="0 0 300 20" preserveAspectRatio="none" fill="none"><path d="M0 12C25 2 50 2 75 10s50 8 75 0 50-8 75 0 50 8 75-2" stroke="#4f7f45" strokeWidth="2.200" vectorEffect="non-scaling-stroke" strokeLinecap="round" /></svg>
                {shots.map((s, i) => <li key={s.id}><button type="button" onClick={() => choose(i)} aria-current={i === index || undefined} aria-label={`${w.photo} ${num(i + 1)}`}><i><b /><b /></i></button></li>)}
              </ol>
            )}
            <div role="group" aria-label={w.group} className="bw-reel-controls">
              <button type="button" onClick={() => choose(index - 1)} aria-disabled={index === 0} aria-label={w.prev}><ChevronIcon dir="left" size={24} /></button>
              {film && (
                <button type="button" onClick={playOrPause} aria-label={runs ? w.pause : last ? w.replay : w.play} className="bw-reel-play">
                  <i aria-hidden><b /><b /></i>
                  <span>{runs ? <PauseIcon size={19} /> : last ? <ReplayIcon size={19} /> : <PlayIcon size={19} />}</span>
                </button>
              )}
              <button type="button" onClick={() => choose(index + 1)} aria-disabled={index === n - 1} aria-label={w.next}><ChevronIcon dir="right" size={24} /></button>
            </div>
            {n > 8 && <p className="bw-reel-count lang-both">{num(index + 1)} / {num(n)}</p>}
            <p aria-live="polite" className="lang-both sr-only">{said}</p>
          </div>
        )}
      </div>
      {many && reduced && (
        <ul aria-label={w.all} className="bw-grid">
          {shots.map((s, i) => <li key={s.id}><button type="button" onClick={() => enlarge(i)}><Photo src={s.src} alt={s.alt} /></button></li>)}
        </ul>
      )}
    </section>
  );
}
