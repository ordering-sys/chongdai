"use client";
/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */

import { useEffect, useMemo, useRef, useSyncExternalStore } from "react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { ChevronIcon, CompareIcon, PauseIcon, PlayIcon, ReplayIcon, RetryIcon } from "./icons";
import { ARM_Y, type Card } from "./mobile";
import { ART } from "./palette";
import { Photo, useNumerals, usePhotographs } from "./Photographs";
import { Label } from "./text";
import { Turns } from "./turns";

/**
 * The family photo mobile under the canopy. A half turn of the wooden arm brings the print behind to the front; the
 * prints always face the guest. It turns by itself once every five seconds while it is being looked at, and stops
 * at the last photograph. It never moves the page. "Compare" holds the turn half way, with both prints side by side.
 * The clock and every choice are in ./turns.ts, the movement in ./mobile.ts; this only draws.
 */
export function Gallery() {
  const { shots, enlarge } = usePhotographs(),
    n = shots.length,
    reduced = !!useReducedMotion(),
    { km, num } = useNumerals();
  const stage = useRef<HTMLDivElement>(null),
    strip = useRef<HTMLUListElement>(null),
    urls = shots.map((s) => s.src).join("\n");
  const turns = useMemo(() => new Turns(urls.split("\n"), reduced), [urls, reduced]);
  const { front, held, playing, pair, failed, said } = useSyncExternalStore(turns.subscribe, turns.read, turns.read);
  const settled = held[front],
    last = settled === n - 1,
    replay = last && !playing && !pair;

  useEffect(() => (stage.current ? turns.mount(stage.current) : undefined), [turns]);
  // The strip keeps the chosen number in view by moving only itself.
  useEffect(() => {
    const ul = strip.current,
      li = ul?.children[settled] as HTMLElement | undefined;
    if (ul && li)
      ul.scrollTo({
        left: li.offsetLeft - (ul.clientWidth - li.offsetWidth) / 2,
        behavior: reduced ? "instant" : "smooth",
      });
  }, [settled, reduced]);

  const name = (i: number) => (km ? `រូបទី${num(i + 1)} ក្នុងចំណោម ${num(n)}` : `Photo ${i + 1} of ${n}`);
  const view = (i: number) => {
    turns.rest();
    enlarge(i, (seen) => {
      turns.back(seen);
      // The print that opened the viewer goes to the back when another was looked at: that one's number is always there.
      if (seen !== i) strip.current?.children[seen]?.querySelector("button")?.focus({ preventScroll: true });
    });
  };
  const cards: Card[] = n > 1 ? ["a", "b"] : ["a"];

  return (
    <section className="bs-photos" aria-labelledby="bs-gallery" data-one={n === 1 || undefined}>
      <Label id="bs-gallery" km="រូបភាព" en="Photos" />
      <div
        ref={stage}
        className="bs-mobile"
        data-pair={pair ? "" : undefined}
        data-still={reduced && n > 1 ? "" : undefined}
      >
        <img src={ART.hub} alt="" aria-hidden loading="lazy" className="bs-hub" />
        <span aria-hidden className="bs-spar-box">
          <img src={ART.spar} alt="" loading="lazy" className="bs-spar" />
        </span>
        {cards.map((c) => (
          <span key={c} aria-hidden data-shade={c} className="bs-print-shade" />
        ))}
        <svg aria-hidden viewBox="0 0 100 60" className="bs-threads">
          {cards.map((c) => (
            <g key={c} data-threads={c}>
              {[-1, 1].map((side) => (
                <line key={side} x1={50 + side * 0.5} y1={ARM_Y * 100} x2={50 + side * 19.6} y2={27.2} />
              ))}
            </g>
          ))}
        </svg>
        {cards.map((c) => {
          const i = held[c],
            hidden = c !== front && !pair;
          return (
            <div key={c} data-card={c} className="bs-card" data-place={c === front ? "front" : "back"}>
              <img src={ART.clamp} alt="" aria-hidden className="bs-clamp" />
              <button
                type="button"
                className="bs-mat"
                onClick={() => view(i)}
                tabIndex={hidden ? -1 : undefined}
                aria-hidden={hidden || undefined}
                aria-label={km ? `មើល${name(i)} ពេញអេក្រង់` : `View ${name(i).toLowerCase()} full screen`}
              >
                <Photo key={shots[i].id} src={shots[i].src} alt={shots[i].alt} sync className="bs-mat-photo" />
              </button>
            </div>
          );
        })}
        {pair && (
          <div className="bs-choices" role="group" aria-label={km ? "ជ្រើសរូបមួយ" : "Choose one"}>
            {pair.map((c) => (
              <button key={c} type="button" onClick={() => turns.choose(held[c])} className="bs-choice">
                <span lang="km">ជ្រើសរូបទី{num(held[c] + 1)}</span>
                <span lang="en">Choose photo {num(held[c] + 1)}</span>
              </button>
            ))}
          </div>
        )}
      </div>
      {n > 1 && (
        <div className="bs-desk">
          {failed !== null && (
            <button type="button" className="bs-retry" onClick={() => turns.choose(failed)}>
              <RetryIcon size={20} />
              <span lang="km">មិនអាចបើករូបទី{num(failed + 1)} បានទេ។ ព្យាយាមម្ដងទៀត</span>
              <span lang="en">Photo {num(failed + 1)} could not be opened. Try again</span>
            </button>
          )}
          <div className="bs-keys">
            <button
              type="button"
              onClick={() => turns.choose(settled - 1)}
              aria-disabled={settled === 0}
              aria-label={km ? "រូបមុន" : "Previous photo"}
              className="bs-key"
            >
              <ChevronIcon dir="left" size={22} />
            </button>
            {!reduced && (
              <button
                type="button"
                onClick={turns.toggle}
                aria-label={
                  replay ? (km ? "មើលឡើងវិញ" : "Replay") : playing ? (km ? "ផ្អាក" : "Pause") : km ? "ចាក់" : "Play"
                }
                className="bs-key"
              >
                {replay ? <ReplayIcon size={22} /> : playing ? <PauseIcon size={22} /> : <PlayIcon size={22} />}
              </button>
            )}
            <button type="button" onClick={turns.compare} aria-pressed={!!pair} className="bs-key bs-compare">
              <CompareIcon size={22} />
              <span lang="km">ប្រៀបធៀប</span>
              <span lang="en">Compare</span>
            </button>
            <button
              type="button"
              onClick={() => turns.choose(settled + 1)}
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
                  onClick={() => turns.choose(i)}
                  aria-label={name(i)}
                  aria-current={i === settled ? "true" : undefined}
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
        {failed !== null
          ? km
            ? "មិនអាចបើករូបនេះបានទេ"
            : "This photo could not be opened"
          : said !== null
            ? name(said)
            : ""}
      </p>
    </section>
  );
}
