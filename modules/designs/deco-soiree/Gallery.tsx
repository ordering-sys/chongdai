"use client";
/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */

import { useCallback, useEffect, useRef, useState, type CSSProperties, type TouchEvent } from "react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { ease, wind } from "./film";
import { ChevronIcon, PauseIcon, PlayIcon, ReplayIcon } from "./icons";
import { ART } from "./palette";
import { Photo, useNumerals, usePhotographs } from "./Photographs";
import { whileSeen } from "./quiet";
import { playReel } from "./reel";
import { Label } from "./text";

const WORDS = {
  km: { play: "លេងរូបភាព", pause: "ផ្អាក", prev: "រូបមុន", next: "រូបបន្ទាប់", replay: "លេងម្តងទៀត", group: "ការលេងរូបភាព", pick: "ជ្រើសរើសរូបភាពដែលត្រូវបង្ហាញបន្ទាប់", all: "រូបភាពទាំងអស់", see: "មើលរូបភាពទី", ready: "រៀបចំរូបភាពទី", photo: "រូបភាព", of: "នៃ", live: "កំពុងបង្ហាញ", waiting: "រូបបន្ទាប់", show: "បង្ហាញរូបនេះ", failed: "មិនអាចបើករូបនេះបានទេ", again: "ព្យាយាមម្តងទៀត" },
  en: { play: "Play photos", pause: "Pause", prev: "Previous photo", next: "Next photo", replay: "Play again", group: "Photo playback", pick: "Choose the photo that waits", all: "All photos", see: "View photo", ready: "Get ready photo", photo: "Photo", of: "of", live: "On screen", waiting: "Up next", show: "Show photo", failed: "This photo did not load", again: "Try again" },
};

/** The stretch of scroll between two photographs in which one lantern takes over from the other; before and after it the picture is whole and still. */
const FROM = 0.34, TO = 0.66;
/** A change the guest asks for (ms): the lever, the second lamp, the dissolve, the first lamp out, the carrier back. `LAND`: when the page itself is moved behind the finished picture. */
const CHANGE = 900, LAND = 640;

/**
 * "The private projection booth", our own piece of theatre: two lanterns, one screen. One photograph is on the screen and the
 * next one waits in the small gate, and a guest may put any photograph in the gate without losing the one they are
 * looking at; "Show photo" then changes them over. Left alone it plays by itself by scrolling the page (./reel.ts), and the
 * scroll's place alone says which photograph is lit, so it runs both ways and a stop is a still.
 *
 * With less motion nothing is held and nothing plays: every button changes the picture at once, and all the photographs
 * also lie in a plain grid. One photograph is one lit print without a booth.
 */
export function Gallery() {
  const { shots, enlarge } = usePhotographs();
  const { km, num } = useNumerals();
  const w = km ? WORDS.km : WORDS.en;
  const n = shots.length, reduced = useReducedMotion(), many = n > 1, film = many && !reduced;
  const box = useRef<HTMLElement>(null), stage = useRef<HTMLDivElement>(null), reel = useRef<ReturnType<typeof playReel>>(null), cue = useRef<HTMLSpanElement>(null), changing = useRef(0);
  const known = useRef(new Set<string>()), touch = useRef<[number, number] | null>(null), paused = useRef(false);
  const [now, setNow] = useState(0);
  const [playing, setPlaying] = useState(true);
  /** The photograph the guest has put in the gate, by its id: the host may take others out meanwhile. */
  const [chosen, setChosen] = useState<string | null>(null);
  const [ready, setReady] = useState<Record<string, "yes" | "no">>({});
  const [tries, setTries] = useState(0);
  /** Said aloud only for something the guest did, never for a photograph that came by itself. */
  const [said, setSaid] = useState("");
  const index = Math.min(now, Math.max(0, n - 1)), last = index === n - 1;
  const picked = chosen === null ? -1 : shots.findIndex((s) => s.id === chosen);
  const gate = picked >= 0 && picked !== index ? picked : last ? index - 1 : index + 1, waits = shots[gate];

  const know = useCallback((id: string, img: HTMLImageElement | null) => {
    known.current.add(id);
    const is = img ? "yes" : "no";
    setReady((r) => (r[id] === is ? r : { ...r, [id]: is }));
  }, []);

  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    return whileSeen(el, (seen) => el.toggleAttribute("data-live", seen));
  }, []);

  const ids = shots.map((s) => s.id).join();
  useEffect(() => {
    const el = box.current, view = stage.current;
    if (!el || !view || !film) return;
    const names = ids.split(",");
    const lit = [...view.querySelectorAll(".ds-slide")].map((s, i) => wind(s, i ? [{ opacity: 0, visibility: "hidden" }, { opacity: 0.01, visibility: "visible", offset: 0.01 }, { opacity: 1, visibility: "visible" }] : [{ opacity: 1 }, { opacity: 1 }]));
    const lanterns = [...view.querySelectorAll(".ds-lantern")].map((l) => wind(l.querySelector(".ds-lantern-light"), [{ opacity: 0 }, { opacity: 1 }]));
    const lever = wind(view.querySelector(".ds-lever > i"), [{ transform: "rotate(-24deg)" }, { transform: "rotate(24deg)" }]);
    const carrier = wind(view.querySelector(".ds-carrier"), [{ transform: "none" }, { transform: "translate3d(-14px, 0, 0)", offset: 0.5 }, { transform: "none" }]);
    let shown = -1;
    const player = (reel.current = playReel(el, names.length, {
      // A preview in a frame of our own never plays by itself either.
      paused: () => paused.current || window.parent !== window,
      ready: (i) => known.current.has(names[i]),
      draw: (at) => {
        const a = Math.floor(at), t = ease(FROM, TO, at - a), even = a % 2 === 0;
        lit.forEach((s, i) => s.to(i <= a ? 1 : i === a + 1 ? t : 0));
        // The lamps never dim together: the coming one is warm before the other goes out.
        const out = 1 - ease(0.5, 1, t), come = ease(0, 0.5, t);
        lanterns[0]?.to(even ? out : come);
        lanterns[1]?.to(even ? come : out);
        lever.to(even ? t : 1 - t);
        carrier.to(ease(0.2, 0.9, at - a));
        const next = Math.round(at);
        if (next !== shown) { shown = next; setNow(next); }
      },
    }));
    return () => { player.end(); reel.current = null; for (const f of [...lit, ...lanterns, lever, carrier]) f.end(); };
  }, [film, ids]);
  useEffect(() => () => window.clearTimeout(changing.current), []);

  const hold = () => { paused.current = true; setPlaying(false); };
  const drop = () => { window.clearTimeout(changing.current); cue.current?.getAnimations().forEach((a) => a.cancel()); };
  /** Puts photograph `to` on the screen: the one beside it by the scroll itself, a far one by a change of lanterns, never past all those between. */
  const project = (to: number) => {
    if (to < 0 || to >= n || to === index) return;
    setSaid(`${w.live}: ${w.photo} ${num(to + 1)} ${w.of} ${num(n)}`);
    setChosen(null);
    drop();
    if (!reel.current) return setNow(to);
    if (Math.abs(to - index) < 2) return reel.current.go(to);
    cue.current?.animate([{ opacity: 0, visibility: "visible", offset: 0 }, { opacity: 0, visibility: "visible", offset: 0.34 }, { opacity: 1, visibility: "visible", offset: 0.68 }, { opacity: 1, visibility: "visible", offset: 1 }], { duration: CHANGE });
    stage.current?.querySelector(".ds-lever")?.animate([{ transform: "none" }, { transform: "rotate(9deg)", offset: 0.18 }, { transform: "none" }], { duration: CHANGE });
    changing.current = window.setTimeout(() => reel.current?.jump(to), LAND + 60);
  };
  const choose = (i: number) => {
    hold();
    setChosen(i === index ? null : shots[i].id);
    setSaid(i === index ? `${w.live}: ${w.photo} ${num(i + 1)}` : `${w.waiting}: ${w.photo} ${num(i + 1)}`);
  };
  const runs = playing && !last;
  const playOrPause = () => {
    if (runs) return hold();
    paused.current = false;
    setPlaying(true);
    if (picked >= 0 && picked !== index) project(picked);
    else if (last) project(0);
    else reel.current?.now();
  };
  const open = (i: number) => { hold(); enlarge(i, (at) => { if (at === i) return; if (reel.current) reel.current.jump(at); else setNow(at); /* Its slide can take the focus only once the jump has been drawn. */ window.setTimeout(() => stage.current?.querySelectorAll<HTMLElement>(".ds-mount")[at]?.focus({ preventScroll: true }), 300); }); };
  const swipe = many ? {
    onTouchStart: (e: TouchEvent) => { touch.current = e.touches.length === 1 ? [e.touches[0].clientX, e.touches[0].clientY] : null; },
    onTouchEnd: (e: TouchEvent) => {
      if (!touch.current) return;
      const x = e.changedTouches[0].clientX - touch.current[0], y = e.changedTouches[0].clientY - touch.current[1];
      touch.current = null;
      // On an enlarged page, sideways means looking around.
      if ((window.visualViewport?.scale ?? 1) < 1.05 && Math.abs(x) > 40 && Math.abs(x) > Math.abs(y) * 1.6) project(index + (x < 0 ? 1 : -1));
    },
  } : {};
  const tabs = many && n <= 12, can = !!waits && ready[waits.id] === "yes";
  return (
    <section ref={box} id="ds-gallery" aria-labelledby="ds-gallery-title" className="ds-photos" data-one={!many || undefined} data-film={film || undefined} style={{ "--steps": (n - 1) * (n > 8 ? 0.6 : 0.85) } as CSSProperties}>
      <div ref={stage} className="ds-stage">
        <Label id="ds-gallery-title" km="អនុស្សាវរីយ៍" en="Moments" />
        <div className="ds-screen" {...swipe}>
          <ol className="ds-slides">
            {shots.map((s, i) => (
              <li key={s.id} className="ds-slide" aria-hidden={i !== index || undefined} data-on={(!film && i === index) || undefined}>
                <button type="button" tabIndex={i === index ? undefined : -1} aria-label={`${w.see} ${num(i + 1)}`} onClick={() => open(i)} className="ds-mount">
                  {(Math.abs(i - index) < 2 || i === gate) && <Photo key={tries} sync src={s.src} alt={s.alt} onReady={(img) => know(s.id, img)} eager={i > 0 && Math.abs(i - index) < 2} />}
                </button>
                {ready[s.id] === "no" && i === index && <button type="button" onClick={() => { known.current.delete(s.id); setTries((t) => t + 1); }} className="ds-retry"><span className="lang-both">{w.failed}<b>{w.again}</b></span></button>}
              </li>
            ))}
          </ol>
          {film && waits && <span ref={cue} aria-hidden className="ds-cue"><Photo src={waits.src} alt="" eager={false} /></span>}
          <span aria-hidden className="ds-screen-frame" />
          {many && <p className="ds-plate lang-both"><i aria-hidden />{w.live} {num(index + 1)}</p>}
        </div>
        {many && (
          <div className="ds-desk">
            {film && <><span aria-hidden className="ds-lantern" data-side="left"><span className="ds-lantern-light" /><img src={ART.projector} alt="" loading="lazy" /></span><span aria-hidden className="ds-lantern" data-side="right"><span className="ds-lantern-light" /><img src={ART.projector} alt="" loading="lazy" /></span></>}
            <div className="ds-gate-row">
              <span className="ds-slot"><span className="ds-carrier">{waits && <Photo key={waits.id} src={waits.src} alt={`${w.waiting}: ${w.photo} ${num(gate + 1)}`} onReady={(img) => know(waits.id, img)} />}</span></span>
              <span aria-hidden className="ds-lever"><i /></span>
              <span className="ds-ready">
                <span className="lang-both"><i aria-hidden />{w.waiting} {num(gate + 1)}</span>
                <button type="button" onClick={() => { hold(); project(gate); }} aria-disabled={!can || undefined} className="ds-show lang-both">{w.show}</button>
              </span>
            </div>
            {tabs
              ? <ol aria-label={w.pick} className="ds-tabs" data-many={n > 6 || undefined}>{shots.map((s, i) => <li key={s.id} style={{ "--lift": Math.abs(i - (n - 1) / 2) / Math.max(1, (n - 1) / 2) } as CSSProperties}><button type="button" onClick={() => choose(i)} aria-current={i === index || undefined} aria-pressed={i === gate} aria-label={`${w.ready} ${num(i + 1)} ${w.of} ${num(n)}`}><span className="lang-both">{num(i + 1)}</span></button></li>)}</ol>
              : <p className="ds-reel-count lang-both">{num(index + 1)} / {num(n)}</p>}
            <div role="group" aria-label={w.group} className="ds-reel-controls">
              <button type="button" onClick={() => project(index - 1)} aria-disabled={index === 0} aria-label={w.prev}><ChevronIcon dir="left" size={24} /></button>
              {film && <button type="button" onClick={playOrPause} aria-label={runs ? w.pause : last && picked < 0 ? w.replay : w.play}>{runs ? <PauseIcon size={22} /> : last && picked < 0 ? <ReplayIcon size={22} /> : <PlayIcon size={22} />}</button>}
              <button type="button" onClick={() => project(index + 1)} aria-disabled={last} aria-label={w.next}><ChevronIcon dir="right" size={24} /></button>
            </div>
            <p aria-live="polite" className="lang-both sr-only">{said}</p>
          </div>
        )}
      </div>
      {many && reduced && (
        <ul aria-label={w.all} className="ds-grid">
          {shots.map((s, i) => <li key={s.id}><button type="button" onClick={() => open(i)}><Photo src={s.src} alt={s.alt} /></button></li>)}
        </ul>
      )}
    </section>
  );
}
