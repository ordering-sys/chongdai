"use client";
/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */

import { useCallback, useEffect, useRef, useState, type CSSProperties, type TouchEvent } from "react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { Breeze } from "./Breeze";
import { clamp, drawn, ease, going, viewOf, wind } from "./film";
import { ChevronIcon, PauseIcon, PlayIcon, ReplayIcon } from "./icons";
import { ART } from "./palette";
import { Photo, useNumerals, usePhotographs } from "./Photographs";
import { playReel } from "./reel";
import { Label } from "./text";

/** Eyes on one arc; of more photographs, the six round the one on show. */
const ROW = 6;

const WORDS = {
  km: { play: "លេងរូបភាព", pause: "ផ្អាក", prev: "រូបមុន", next: "រូបបន្ទាប់", replay: "លេងម្តងទៀត", group: "ការលេងរូបភាព", pick: "ជ្រើសរើសរូបភាព", photo: "រូបភាព", of: "នៃ" },
  en: { play: "Play photos", pause: "Pause", prev: "Previous photo", next: "Next photo", replay: "Play again", group: "Photo playback", pick: "Choose a photo", photo: "Photo", of: "of" },
};

/** The shape a photograph is printed in: its own, so nothing is cut away. */
const shape = (img: HTMLImageElement) => clamp(img.naturalWidth / (img.naturalHeight || 1), 0.4, 2.6);

/** Which feather of its arc a photograph sits on, counted from the middle one. */
const place = (i: number, n: number) => { const row = Math.floor(i / ROW), many = Math.min(ROW, n - row * ROW); return { k: (i % ROW) - (many - 1) / 2 }; };

/** A print on its way through, `d` photographs from its own place (-1 to 1): it rises out of the feathers, stands whole and flat, and goes on towards the guest. */
const passing = (look: (d: number) => Keyframe) => drawn((at) => look(at * 2 - 1), 40);
const there = (d: number) => (d < 0 ? ease(0.3, 0.64, 1 + d) : 1 - ease(0.4, 0.72, d));
const PRINT = passing((d) => { const off = 1 - there(d); return { opacity: 1 - off, transform: d < 0 ? `translate3d(0, ${(off * 17).toFixed(2)}%, 0) rotate(${(off * 3.4).toFixed(2)}deg) scale(${(1 - off * 0.14).toFixed(4)})` : `translate3d(0, ${(off * -5).toFixed(2)}%, 0) rotate(${(off * -1.6).toFixed(2)}deg) scale(${(1 + off * 0.07).toFixed(4)})` }; });
const DRIFT = passing((d) => ({ transform: `scale(${(1 + d * d * 0.14).toFixed(4)})` }));
const SHEEN: Keyframe[] = [{ offset: 0, opacity: 0, backgroundPosition: "100% 0" }, { offset: 0.27, opacity: 0, backgroundPosition: "100% 0" }, { offset: 0.33, opacity: 1, backgroundPosition: "85% 0" }, { offset: 0.46, opacity: 1, backgroundPosition: "12% 0" }, { offset: 0.5, opacity: 0, backgroundPosition: "0 0" }, { offset: 1, opacity: 0, backgroundPosition: "0 0" }];

/**
 * "Eyes of the Feather": one large print over an arc of feather eyes, each with a small preview of one
 * photograph. The page holds still here while a light goes from eye to eye and each print rises out of
 * the feathers. The scroll moves it, down and back up, and it also plays by itself by moving the scroll
 * (./reel.ts). A guest can tap an eye, swipe, use the buttons, pause it or open a print; their hand
 * always comes first.
 *
 * With less motion nothing is held and nothing plays: the eyes and buttons change the print at once.
 * One photograph is a single print.
 */
export function Gallery() {
  const { shots, enlarge } = usePhotographs();
  const { km, num } = useNumerals();
  const w = km ? WORDS.km : WORDS.en;
  const n = shots.length, reduced = useReducedMotion(), spread = n > 1, film = spread && !reduced;
  const box = useRef<HTMLElement>(null), reel = useRef<ReturnType<typeof playReel>>(null);
  const paused = useRef(false), known = useRef<Record<string, number>>({}), touch = useRef<[number, number] | null>(null);
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  /** Said aloud only for a photograph the guest chose, never for one that came by itself. */
  const [said, setSaid] = useState("");
  /** Each photograph's own shape, known once it or its small preview has come. The stage is as tall as the tallest needs, and then stays. */
  const [shapes, setShapes] = useState<Record<string, number>>({});
  const know = useCallback((id: string, r: number) => { known.current[id] = r; setShapes((all) => (all[id] === r ? all : { ...all, [id]: r })); }, []);
  const least = shots.every((s) => shapes[s.id]) ? Math.max(0.62, Math.min(...shots.map((s) => shapes[s.id]))) : 0.8;
  // The host may take photographs out in the editor while this is on screen.
  if (index >= n && n > 0) setIndex(n - 1);

  const ids = shots.map((s) => s.id).join();
  useEffect(() => {
    const el = box.current;
    if (!el || !film) return;
    const names = ids.split(","), all = (q: string) => [...el.querySelectorAll(q)];
    const prints = all(".pd-slide").map((s) => [wind(s, PRINT), wind(s.querySelector(".pd-drift"), DRIFT), wind(s.querySelector(".pd-sheen"), SHEEN)]);
    const turns = names.map((_, i) => ({ transform: `rotate(calc(${place(i, names.length).k} * var(--turn)))` }));
    const light = wind(el.querySelector(".pd-light > i"), turns), glow = wind(el.querySelector(".pd-light"), [{ opacity: 0 }, { opacity: 1 }]);
    const sway = wind(el.querySelector(".pd-fan-row"), [{ transform: "rotate(1.7deg)" }, { transform: "rotate(-1.7deg)" }]);
    // The feathers spread as the gallery comes up and fold as it leaves.
    const parts = all("[data-turn]").map((p) => wind(p, [{ transform: "rotate(0deg) translateY(34px)" }, { transform: "rotate(calc(var(--k) * var(--turn)))" }]));
    let screen = 0.5;
    const stop = going(el, { from: 1, to: 0 }, {
      lag: 70,
      measure: () => { const view = viewOf(el); screen = view / (view + el.getBoundingClientRect().height); },
      draw: (at) => {
        const open = ease(screen * 0.35, screen * 0.98, at) * (1 - 0.7 * ease(1 - screen * 0.9, 1, at));
        for (const p of parts) p.to(open);
        glow.to(ease(0.9, 1, open));
      },
    });
    const player = (reel.current = playReel(el, names.length, {
      // A preview in a frame of our own never plays by itself either.
      paused: () => paused.current || window.parent !== window,
      ready: (i) => names[i] in known.current,
      draw: (at) => {
        prints.forEach((p, i) => p.forEach((f) => f.to((clamp(at - i, -1, 1) + 1) / 2)));
        // The light waits at each eye, then sets off for the next.
        const from = Math.min(names.length - 2, Math.floor(at));
        light.to((from + ease(0.24, 0.72, at - from)) / (names.length - 1));
        sway.to(at / (names.length - 1));
        setIndex(Math.round(at));
      },
    }));
    return () => {
      player.end();
      reel.current = null;
      stop();
      for (const f of [...prints.flat(), ...parts, light, glow, sway]) f.end();
    };
  }, [film, ids]);

  const choose = (to: number) => {
    if (to < 0 || to >= n) return;
    setSaid(`${w.photo} ${num(to + 1)} ${w.of} ${num(n)}`);
    if (reel.current) reel.current.go(to);
    else setIndex(to);
  };
  const last = index === n - 1, runs = playing && !last;
  const playOrPause = () => {
    const go = last || !playing;
    paused.current = !go;
    setPlaying(go);
    if (last) reel.current?.go(0);
    else if (go) reel.current?.now();
  };
  const row = Math.floor(index / ROW);
  const at = (i: number) => ({ "--k": place(i, n).k }) as CSSProperties;
  // A few plain feathers at both sides, so that two or three photographs still make a fan.
  const here = Math.min(ROW, n - row * ROW), extra = here < ROW ? Math.ceil((ROW - here) / 2) : 0;
  const swipe = film ? {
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
    <section ref={box} id="pd-gallery" aria-labelledby="pd-gallery-title" className="pd-photos" data-film={film || undefined} data-one={!spread || undefined} style={{ "--least": least, "--steps": (n - 1) * (n > 8 ? 0.55 : 0.75) } as CSSProperties}>
      <div className="pd-hold" {...swipe}>
        {film && <Breeze />}
        <Label id="pd-gallery-title" km="អនុស្សាវរីយ៍" en="Moments" />
        <div className="pd-stage-print">
          <button type="button" onClick={() => enlarge(index)} className="pd-print-button">
            {shots.map((s, i) => (
              <span key={s.id} className="pd-slide" data-state={i === index ? "on" : undefined} aria-hidden={i !== index || undefined}>
                <span className="pd-print" style={{ "--r": shapes[s.id] ?? 0.8 } as CSSProperties}>
                  <span className="pd-frame"><span className="pd-drift">{Math.abs(i - index) < 3 && <Photo src={s.src} alt={i === index ? s.alt : ""} onReady={(img) => know(s.id, img ? shape(img) : 0.8)} />}</span></span>
                  <i className="pd-sheen" />
                </span>
              </span>
            ))}
          </button>
        </div>
        {spread && (
          <>
            <div className="pd-fan-row">
              <div aria-hidden className="pd-shafts">
                {Array.from({ length: n + extra * 2 }, (_, j) => {
                  const i = j - extra, own = i >= 0 && i < n, k = own ? at(i) : { "--k": i < 0 ? i - (here - 1) / 2 : i - n + here - (here - 1) / 2 } as CSSProperties;
                  return <span key={j} data-turn data-on={i === index || undefined} data-away={(own && Math.floor(i / ROW) !== row) || undefined} style={k}><img src={ART.feather} width={330} height={780} alt="" loading="lazy" /></span>;
                })}
              </div>
              <ol aria-label={w.pick} className="pd-eyes">
                {shots.map((s, i) => (
                  <li key={s.id} data-turn data-away={Math.floor(i / ROW) !== row || undefined} style={at(i)}>
                    <button type="button" onClick={() => choose(i)} aria-current={i === index || undefined} aria-label={`${w.photo} ${num(i + 1)}`} className="pd-eye"><span><Photo src={s.src} alt="" onReady={(img) => know(s.id, img ? shape(img) : 0.8)} /></span></button>
                  </li>
                ))}
              </ol>
              {film && <span aria-hidden className="pd-light"><i /></span>}
            </div>
            <div role="group" aria-label={w.group} className="pd-reel-controls">
              <button type="button" onClick={() => choose(index - 1)} aria-disabled={index === 0} aria-label={w.prev}><ChevronIcon dir="left" size={20} /></button>
              {film && (
                <button type="button" onClick={playOrPause} aria-label={runs ? w.pause : last ? w.replay : w.play} className="pd-reel-play">
                  {runs ? <PauseIcon size={20} /> : last ? <ReplayIcon size={20} /> : <PlayIcon size={20} />}
                </button>
              )}
              <button type="button" onClick={() => choose(index + 1)} aria-disabled={last} aria-label={w.next}><ChevronIcon dir="right" size={20} /></button>
              <p className="lang-both">{num(index + 1)} / {num(n)}</p>
            </div>
            <p aria-live="polite" className="lang-both sr-only">{said}</p>
          </>
        )}
      </div>
    </section>
  );
}
