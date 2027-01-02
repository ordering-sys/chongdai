"use client";
/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */

import { useEffect, useRef, useState, type CSSProperties, type TouchEvent } from "react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { part, wind } from "@/modules/designs/shared/film";
import { whileSeen } from "@/modules/designs/shared/quiet";
import { playReel } from "@/modules/designs/shared/reel";
import { ChevronIcon, CompareIcon, PauseIcon, PlayIcon, ReplayIcon, RetryIcon } from "./icons";
import { rigging, type Card } from "./mobile";
import { ART } from "./palette";
import { Photo, useNumerals, usePhotographs } from "./Photographs";
import { Label } from "./text";

/** The stretch of scroll between two photographs in which they change places; before and after it the front print hangs still. */
const FROM = 0.28,
  TO = 0.72;
/** The balloons that go up, one with each new photograph. */
const FLIERS = [ART["b-pink"], ART["b-blue"], ART["b-lemon"], ART["b-coral"], ART["b-mint"]];
/** The three balloons that carry each print. */
const BUNCH: Record<Card, string[]> = {
  a: [ART["b-lemon"], ART["b-blue"], ART["b-pink"]],
  b: [ART["b-mint"], ART["b-white"], ART["b-coral"]],
};
/** The even photographs hang from one bunch, the odd ones from the other. */
const clampOf = (i: number): Card => (i % 2 ? "b" : "a");

/**
 * The family photographs under the canopy, each carried by a bunch of party balloons. One drifts aside while the next
 * comes forward; the prints always face the guest. Left alone it plays by itself, by scrolling the page (shared/reel.ts), and the
 * scroll's place alone says how far they have gone, so it runs both ways and a stop is a still. "Compare" stops in
 * the middle of a turn, with both prints side by side. The movement is in ./mobile.ts.
 *
 * With less motion nothing is pinned and nothing plays: every button changes the photograph at once.
 */
export function Gallery() {
  const { shots, enlarge } = usePhotographs(),
    n = shots.length,
    many = n > 1,
    reduced = !!useReducedMotion(),
    film = many && !reduced,
    { km, num } = useNumerals();
  const box = useRef<HTMLElement>(null),
    stage = useRef<HTMLDivElement>(null),
    fliers = useRef<HTMLDivElement>(null),
    strip = useRef<HTMLUListElement>(null),
    reel = useRef<ReturnType<typeof playReel>>(null);
  /** Photographs that have loaded or failed: it never plays on to an empty print. */
  const known = useRef(new Set<string>()),
    paused = useRef(false),
    touch = useRef<[number, number] | null>(null);
  /** The middle of a turn being held for "Compare"; what the guest asked for last, so quick taps add up. */
  const beside = useRef<{ at: number; there: boolean } | null>(null),
    asked = useRef<{ i: number; over: number } | null>(null);
  /** `now`: the photograph in front. `turn`: the turn from photograph `turn` to the next one is the one being shown. */
  const [{ now, turn }, setPlace] = useState({ now: 0, turn: 0 });
  const [playing, setPlaying] = useState(true),
    [pair, setPair] = useState(false),
    [failed, setFailed] = useState<Record<string, boolean>>({}),
    [tries, setTries] = useState(0);
  /** Said aloud only for something the guest did, never for a photograph that came by itself. */
  const [said, setSaid] = useState<number | null>(null);
  const index = Math.min(now, n - 1),
    last = index === n - 1,
    at = film ? Math.min(turn, Math.max(0, n - 2)) : Math.min(index, Math.max(0, n - 2)),
    /** From left to right. */
    sides = film || index === at ? [at, at + 1] : [at + 1, at];

  const know = (id: string, ok: boolean) => {
    known.current.add(id);
    setFailed((f) => (!!f[id] === !ok ? f : { ...f, [id]: !ok }));
  };

  const ids = shots.map((s) => s.id).join();
  useEffect(() => {
    const el = box.current,
      view = stage.current;
    if (!el || !view || !film) return;
    const names = ids.split(","),
      rig = rigging(view);
    const rise = [...(fliers.current?.children ?? [])].map((b, i) => {
      const lean = i % 2 ? -1 : 1;
      return wind(b, [
        { transform: `translate3d(0, 0, 0) rotate(${lean * 5}deg)` },
        { transform: `translate3d(${lean * 9}cqw, -75cqh, 0) rotate(${lean * -4}deg)` },
        { transform: `translate3d(${lean * 2}cqw, -165cqh, 0) rotate(${lean * 5}deg)` },
      ]);
    });
    let from = -1,
      front = -1;
    const player = (reel.current = playReel(el, names.length, {
      // A preview in a frame of our own never plays by itself either.
      paused: () => paused.current || !!beside.current || window.parent !== window,
      ready: (i) => known.current.has(names[i]),
      draw: (place) => {
        const k = Math.min(Math.floor(place), names.length - 2),
          near = Math.round(place);
        if (k !== from) rig.rest(clampOf(k), 1);
        rig.draw(part(FROM, TO, place - k));
        rise.forEach((b, i) => b.to(part(i + 0.08, i + 1.08, place)));
        if (k !== from || near !== front) setPlace({ now: near, turn: k });
        from = k;
        front = near;
        const held = beside.current;
        if (!held) return;
        const off = Math.abs(place - held.at);
        if (!held.there && off < 0.01) {
          held.there = true;
          setPair(true);
        } else if (held.there && off > 0.05) {
          // The guest scrolled on.
          beside.current = null;
          setPair(false);
        }
      },
    }));
    let wide = view.offsetWidth;
    const size = new ResizeObserver(() => {
      if (view.offsetWidth === wide) return;
      wide = view.offsetWidth;
      rig.build();
    });
    size.observe(view);
    return () => {
      size.disconnect();
      player.end();
      reel.current = null;
      beside.current = null;
      rig.end();
      for (const b of rise) b.end();
    };
  }, [film, ids]);

  useEffect(() => {
    const el = stage.current;
    return el ? whileSeen(el, (seen) => el.toggleAttribute("data-live", seen)) : undefined;
  }, []);
  // The strip keeps the chosen number in view by moving only itself.
  useEffect(() => {
    const ul = strip.current,
      li = ul?.children[index] as HTMLElement | undefined;
    if (ul && li)
      ul.scrollTo({
        left: li.offsetLeft - (ul.clientWidth - li.offsetWidth) / 2,
        behavior: reduced ? "instant" : "smooth",
      });
  }, [index, reduced]);

  const name = (i: number) => (km ? `រូបទី${num(i + 1)} ក្នុងចំណោម ${num(n)}` : `Photo ${i + 1} of ${n}`);
  const apart = () => {
    beside.current = null;
    setPair(false);
  };
  const choose = (i: number) => {
    if (i < 0 || i >= n) return;
    window.clearTimeout(asked.current?.over);
    asked.current = { i, over: window.setTimeout(() => (asked.current = null), 1200) };
    apart();
    setSaid(i);
    if (reel.current) reel.current.go(i);
    else setPlace({ now: i, turn: i });
  };
  /** One on or back, counted from the last tap while the page is still on its way there. */
  const step = (by: number) => choose((asked.current?.i ?? index) + by);
  const compare = () => {
    if (pair) return choose(at);
    if (!reel.current) return setPair(true);
    const held = (beside.current = { at: last ? n - 1.5 : index + 0.5, there: false });
    reel.current.go(held.at);
    // Stopped by the guest's hand on the way: it goes on as before.
    window.setTimeout(() => {
      if (beside.current === held && !held.there) beside.current = null;
    }, 2500);
  };
  const runs = playing && !last,
    replay = last && !pair;
  const toggle = () => {
    if (runs && !pair) {
      paused.current = true;
      return setPlaying(false);
    }
    paused.current = false;
    setPlaying(true);
    apart();
    if (replay) choose(0);
    else reel.current?.now();
  };
  const view = (i: number) =>
    enlarge(i, (seen) => {
      if (reel.current) reel.current.jump(seen);
      else setPlace({ now: seen, turn: seen });
      // The print that opened the viewer goes to the back when another was looked at: that one's number is always there.
      if (seen !== i) strip.current?.children[seen]?.querySelector("button")?.focus({ preventScroll: true });
    });
  const swipe = many
    ? {
        onTouchStart: (e: TouchEvent) => {
          touch.current = e.touches.length === 1 ? [e.touches[0].clientX, e.touches[0].clientY] : null;
        },
        onTouchEnd: (e: TouchEvent) => {
          if (!touch.current) return;
          const x = e.changedTouches[0].clientX - touch.current[0],
            y = e.changedTouches[0].clientY - touch.current[1];
          touch.current = null;
          // On an enlarged page, sideways means looking around.
          if ((window.visualViewport?.scale ?? 1) < 1.05 && Math.abs(x) > 40 && Math.abs(x) > Math.abs(y) * 1.6)
            step(x < 0 ? 1 : -1);
        },
      }
    : {};
  const cards: Card[] = many ? ["a", "b"] : ["a"],
    front = clampOf(index),
    broken = failed[shots[index].id];

  return (
    <section
      ref={box}
      id="bs-gallery"
      className="bs-photos"
      aria-labelledby="bs-gallery-title"
      data-one={!many || undefined}
      data-film={film || undefined}
      style={{ "--steps": (n - 1) * (n > 8 ? 0.6 : 0.85) } as CSSProperties}
    >
      <div className="bs-album">
        {film && (
          <div ref={fliers} aria-hidden className="bs-fliers">
            {shots.slice(1).map((s, i) => (
              <img key={s.id} src={FLIERS[i % FLIERS.length]} alt="" />
            ))}
          </div>
        )}
        <Label id="bs-gallery-title" km="រូបភាព" en="Photos" />
        <div
          ref={stage}
          className="bs-mobile"
          data-pair={pair ? "" : undefined}
          data-still={reduced && many ? "" : undefined}
          {...swipe}
        >
          {cards.map((c) => (
            <span key={c} aria-hidden data-shade={c} className="bs-print-shade" />
          ))}
          {cards.map((c) => {
            const held = clampOf(at) === c ? at : at + 1,
              hidden = c !== front && !pair;
            return (
              <div key={c} data-card={c} className="bs-card" data-place={c === front ? "front" : "back"}>
                <span aria-hidden className="bs-lift">
                  <svg viewBox="0 0 80 34">
                    <path d="M40 24L14.3 33.4M40 24L65.7 33.4" />
                  </svg>
                  <span className="bs-carried">
                    {BUNCH[c].map((src, i) => (
                      <span key={src} style={{ "--i": i } as CSSProperties}>
                        <img src={src} alt="" />
                        <i />
                      </span>
                    ))}
                  </span>
                  <img src={ART.knot} alt="" className="bs-lift-bow" />
                </span>
                <img src={ART.clamp} alt="" aria-hidden className="bs-clamp" />
                <button
                  type="button"
                  className="bs-mat"
                  onClick={() => view(held)}
                  tabIndex={hidden ? -1 : undefined}
                  aria-hidden={hidden || undefined}
                  aria-label={km ? `មើល${name(held)} ពេញអេក្រង់` : `View ${name(held).toLowerCase()} full screen`}
                >
                  {/* The neighbours wait here too, so that a print is never empty when its turn comes. */}
                  {shots.map((s, i) =>
                    clampOf(i) === c && Math.abs(i - index) < 3 ? (
                      <span key={`${s.id} ${tries}`} data-on={i === held || undefined}>
                        <Photo
                          src={s.src}
                          alt={i === held ? s.alt : ""}
                          eager={i > 0 && Math.abs(i - index) < 2}
                          sync
                          onReady={(img) => know(s.id, !!img)}
                          className="bs-mat-photo"
                        />
                      </span>
                    ) : null,
                  )}
                </button>
              </div>
            );
          })}
          {pair && (
            <div className="bs-choices" role="group" aria-label={km ? "ជ្រើសរូបមួយ" : "Choose one"}>
              {sides.map((i) => (
                <button key={i} type="button" onClick={() => choose(i)} className="bs-choice">
                  <span lang="km">ជ្រើសរូបទី{num(i + 1)}</span>
                  <span lang="en">Choose photo {num(i + 1)}</span>
                </button>
              ))}
            </div>
          )}
          {broken && !pair && (
            <button
              type="button"
              className="bs-retry"
              onClick={() => {
                known.current.delete(shots[index].id);
                setTries((t) => t + 1);
              }}
            >
              <RetryIcon size={20} />
              <span lang="km">មិនអាចបើករូបទី{num(index + 1)} បានទេ។ ព្យាយាមម្ដងទៀត</span>
              <span lang="en">Photo {num(index + 1)} could not be opened. Try again</span>
            </button>
          )}
        </div>
        {many && (
          <div className="bs-desk">
            <div className="bs-keys">
              <button
                type="button"
                onClick={() => step(-1)}
                aria-disabled={index === 0}
                aria-label={km ? "រូបមុន" : "Previous photo"}
                className="bs-key"
              >
                <ChevronIcon dir="left" size={22} />
              </button>
              {film && (
                <button
                  type="button"
                  onClick={toggle}
                  aria-label={
                    replay
                      ? km
                        ? "មើលឡើងវិញ"
                        : "Replay"
                      : runs && !pair
                        ? km
                          ? "ផ្អាក"
                          : "Pause"
                        : km
                          ? "ចាក់"
                          : "Play"
                  }
                  className="bs-key"
                >
                  {replay ? <ReplayIcon size={22} /> : runs && !pair ? <PauseIcon size={22} /> : <PlayIcon size={22} />}
                </button>
              )}
              <button type="button" onClick={compare} aria-pressed={pair} className="bs-key bs-compare">
                <CompareIcon size={22} />
                <span lang="km">ប្រៀបធៀប</span>
                <span lang="en">Compare</span>
              </button>
              <button
                type="button"
                onClick={() => step(1)}
                aria-disabled={last}
                aria-label={km ? "រូបបន្ទាប់" : "Next photo"}
                className="bs-key"
              >
                <ChevronIcon dir="right" size={22} />
              </button>
            </div>
            <ul ref={strip} className="bs-strip">
              {shots.map((s, i) => (
                <li key={s.id}>
                  <button
                    type="button"
                    onClick={() => choose(i)}
                    aria-label={name(i)}
                    aria-current={i === index ? "true" : undefined}
                    className="bs-peg-photo"
                  >
                    <Photo src={s.src} alt="" />
                    <b aria-hidden>{num(i + 1)}</b>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}
        <p aria-live="polite" className="sr-only">
          {said !== null ? name(said) : ""}
        </p>
      </div>
    </section>
  );
}
