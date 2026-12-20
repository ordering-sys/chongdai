"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/**
 * Background music for the guest page: an audio file (a built-in song from the
 * `songs` bucket, or the host's uploaded song). `play()` must be called from a
 * tap so browsers allow sound. `broken` turns true if the song can't load; the
 * page then hides its music button. Render `element` once.
 */
export function useMusic(url: string | null) {
  const [playing, setPlaying] = useState(false);
  const [broken, setBroken] = useState(false);
  const audio = useRef<HTMLAudioElement>(null);

  const fade = useRef(0);
  useEffect(() => () => cancelAnimationFrame(fade.current), []);

  const play = useCallback((fadeSeconds = 0) => {
    const el = audio.current;
    if (!el) return;
    cancelAnimationFrame(fade.current);
    el.volume = fadeSeconds ? 0.04 : 1;
    el.play().then(
      () => {
        setPlaying(true);
        if (!fadeSeconds || el.volume === 1 || audio.current !== el) return;
        const start = performance.now();
        const rise = (now: number) => {
          const progress = Math.min(1, Math.max(0, now - start) / (fadeSeconds * 1000));
          el.volume = 0.04 + 0.96 * progress * progress;
          if (progress < 1) fade.current = requestAnimationFrame(rise);
        };
        fade.current = requestAnimationFrame(rise);
      },
      () => {
        el.volume = 1;
        setPlaying(false);
        // Some browsers still refuse (power saving, the tap ended before the audio was ready).
        // Try once more on the guest's next touch anywhere on the page.
        window.addEventListener("pointerdown", () => void el.play().then(() => setPlaying(true), () => {}), { once: true });
      },
    );
  }, []);

  const pause = useCallback(() => {
    cancelAnimationFrame(fade.current);
    audio.current?.pause();
    setPlaying(false);
  }, []);

  const element = url ? (
    <audio
      ref={audio}
      src={url}
      loop
      preload="none"
      onPause={() => setPlaying(false)}
      onPlaying={() => setPlaying(true)}
      onError={() => {
        console.warn("[guest] music failed to load:", url);
        setBroken(true);
        setPlaying(false);
      }}
    />
  ) : null;

  return { playing, broken, play, pause, element };
}
