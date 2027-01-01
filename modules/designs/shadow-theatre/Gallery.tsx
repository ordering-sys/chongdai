"use client";
/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */

import { useCallback, useEffect, useRef, useState, type CSSProperties, type TouchEvent } from "react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { Bird } from "./Bird";
import { clamp, drawn, ease, going, sized, viewOf, wind } from "./film";
import { ChevronIcon, PauseIcon, PlayIcon, ReplayIcon } from "./icons";
import { ART, BIRD, CLOTH } from "./palette";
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

/** The stretch of scroll between two photographs in which the wing goes over; before and after it a photograph stands clear. */
const FROM = 0.32, TO = 0.68;
/** How far the wing has been raised at `t` (degrees): from under the lower rail, over half of the screen at the very middle, and out at its own side. */
const RAISED = (t: number) => -27 + 228 * ease(-0.06, 1.06, t) ** 1.5;
/** The edge between the two photographs runs this much below the wing's upper line, always under the leather (degrees). */
const UNDER = 6.8;

/** The wing's turn, and the same moment's cut through the coming photograph: a slice round the wing's pin, in the pixels of a screen `w` by `h`. */
const TURN = drawn((t) => ({ transform: `rotate(${-RAISED(t).toFixed(2)}deg)` }), 60);
function slice(w: number, h: number, right: boolean) {
  const reach = (w + h) * 2, x0 = -0.02 * w, y0 = 1.03 * h;
  const at = (deg: number) => { const a = (deg * Math.PI) / 180, x = x0 + Math.cos(a) * reach; return `${(right ? w - x : x).toFixed(1)}px ${(y0 - Math.sin(a) * reach).toFixed(1)}px`; };
  return drawn((t) => { const open = clamp(RAISED(t) - UNDER, 0, 120); return { clipPath: `polygon(${right ? w - x0 : x0}px ${y0}px, ${[0, 1, 2, 3].map((k) => at((open * k) / 3)).join(", ")})` }; }, 60);
}

/**
 * "The Shadow Play": each photograph stands whole on a second lit screen. The page holds still here while a
 * bird raises its wing across it: the wing's own line is the edge between the photograph that goes and the one
 * that comes, and the next is brought by the other bird, from the other side. Each picture has one owner:
 * playback and scroll both only move the scroll (./reel.ts), and its place alone gives the wing, the cut, the
 * number and the photograph that opens. A guest can tap a number, swipe, use the buttons, pause it or open
 * a print; their hand always comes first.
 *
 * With less motion nothing is held and nothing plays: the buttons change the photograph at once, and all
 * the photographs also lie in a plain grid. One photograph is one still screen.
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

  // The camera comes up to the screen and goes on past it; a branch's shadow crosses its lower edge meanwhile.
  useEffect(() => {
    const el = box.current;
    if (!el || reduced) return;
    const set = wind(el.querySelector(".st-play"), [{ transform: "scale(0.82)" }, { transform: "none", offset: 0.5 }, { transform: "scale(1.1)" }]);
    const branch = wind(el.querySelector(".st-play-branch"), [{ transform: "translate3d(16%, 0, 0)" }, { transform: "translate3d(-16%, 0, 0)" }]);
    let screens = 0.4;
    const stop = going(el, { from: 1, to: 0 }, {
      lag: 70,
      measure: () => { const view = viewOf(el); screens = view / (view + el.getBoundingClientRect().height); },
      draw: (at) => { set.to(ease(0, screens, at) / 2 + ease(1 - screens, 1, at) / 2); branch.to(at); },
    });
    return () => { stop(); set.end(); branch.end(); };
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
    const names = ids.split(","), view = screen.current, prints = [...el.querySelectorAll<HTMLElement>(".st-scene")];
    if (!view) return;
    const wings = (["left", "right"] as const).map((side) => wind(el.querySelector(`.st-sweep[data-side="${side}"] > span`), TURN));
    // The small birds on the beam: the one whose turn it is lifts its own wing and bows.
    const small = (["left", "right"] as const).map((side) => [
      wind(el.querySelector(`.st-perch [data-side="${side}"] .st-wing`), [{ transform: "rotate(-16deg)" }, { transform: "rotate(74deg)", offset: 0.5 }, { transform: "rotate(-16deg)" }]),
      wind(el.querySelector(`.st-perch [data-side="${side}"] .st-neck`), [{ transform: "rotate(-4deg)" }, { transform: "rotate(20deg)", offset: 0.5 }, { transform: "rotate(-4deg)" }]),
    ]);
    let cuts: ReturnType<typeof wind>[] = [], a = 0, t = 0, last = "";
    const place = () => {
      cuts.forEach((c, i) => c.to(i <= a ? 1 : i === a + 1 ? t : 0));
      [0, 1].forEach((k) => { const now = a % 2 === k ? t : 0; wings[k].to(now); small[k].forEach((w) => w.to(now)); });
    };
    // The cut is in pixels, so a turned phone or another language's heading gives it a new one.
    const fit = sized([view], () => { for (const c of cuts) c.end(); cuts = prints.map((p, i) => wind(p, i ? slice(view.offsetWidth, view.offsetHeight, i % 2 === 0) : [{ clipPath: "none" }, { clipPath: "none" }])); place(); });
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
    return () => { player.end(); reel.current = null; fit(); for (const f of [...cuts, ...wings, ...small.flat()]) f.end(); };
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
    <section ref={box} id="st-gallery" aria-labelledby="st-gallery-title" className="st-photos" data-one={!many || undefined} data-film={film || undefined} style={{ "--steps": (n - 1) * (n > 8 ? 0.6 : 0.85) } as CSSProperties}>
      <div ref={stage} className="st-stage" {...swipe}>
        <picture className="st-cloth"><source media="(min-width: 760px) and (max-height: 480px)" srcSet={CLOTH.wide} /><img src={CLOTH.tall} alt="" loading="lazy" /></picture>
        <span aria-hidden className="st-dim" />
        <span aria-hidden className="st-wick" />
        <Label id="st-gallery-title" km="អនុស្សាវរីយ៍" en="Moments" />
        <div className="st-play">
          <span aria-hidden className="st-perch"><span><Bird side="left" /></span><span><Bird side="right" /></span></span>
          <div ref={screen} className="st-screen">
            {/* One button for the screen: it always opens the photograph that is counted as shown. */}
            <button type="button" onClick={() => enlarge(index)} className="st-open">
              {shots.map((s, i) => (
                <span key={s.id} className="st-scene" data-state={i === index ? "on" : i === other ? "off" : undefined} aria-hidden={i !== index || undefined} style={{ "--r": shapes[s.id] ?? 0.8 } as CSSProperties}>
                  <span className="st-print">{Math.abs(i - index) < 3 && <Photo sync src={s.src} alt={i === index ? s.alt : ""} onReady={(img) => know(s.id, img ? shape(img) : 0.8)} eager={i > 0 && (i === index || i === index + 1)} />}</span>
                </span>
              ))}
            </button>
          </div>
          {film && (["left", "right"] as const).map((side) => (
            <span key={side} aria-hidden className="st-sweep" data-side={side}>
              <span><img src={BIRD.shade} width={444} height={276} alt="" loading="lazy" className="st-sweep-shade" /><img src={BIRD.wing[side === "left" ? "a" : "b"]} width={1000} height={580} alt="" loading="lazy" /></span>
            </span>
          ))}
          <i aria-hidden className="st-frame" />
          <img src={ART.branch} width={1200} height={519} alt="" loading="lazy" className="st-play-branch" />
        </div>
        {many && (
          <div className="st-helm">
            <div role="group" aria-label={w.group} className="st-reel-controls">
              <button type="button" onClick={() => choose(index - 1)} aria-disabled={index === 0} aria-label={w.prev}><ChevronIcon dir="left" size={20} /></button>
              {film && (
                <button type="button" onClick={playOrPause} aria-label={runs ? w.pause : last ? w.replay : w.play} className="st-reel-play">
                  {runs ? <PauseIcon size={20} /> : last ? <ReplayIcon size={20} /> : <PlayIcon size={20} />}
                </button>
              )}
              <button type="button" onClick={() => choose(index + 1)} aria-disabled={index === n - 1} aria-label={w.next}><ChevronIcon dir="right" size={20} /></button>
              <p className="lang-both">{num(index + 1)} / {num(n)}</p>
            </div>
            <ol aria-label={w.pick} className="st-scenes">
              {shots.map((s, i) => <li key={s.id}><button type="button" onClick={() => choose(i)} aria-current={i === index || undefined} data-lit={i < index || undefined} aria-label={`${w.photo} ${num(i + 1)}`}><span className="lang-both">{num(i + 1)}</span></button></li>)}
            </ol>
            <p aria-live="polite" className="lang-both sr-only">{said}</p>
          </div>
        )}
      </div>
      {many && reduced && (
        <ul aria-label={w.all} className="st-grid">
          {shots.map((s, i) => <li key={s.id}><button type="button" onClick={() => enlarge(i)}><Photo src={s.src} alt={s.alt} /></button></li>)}
        </ul>
      )}
    </section>
  );
}
