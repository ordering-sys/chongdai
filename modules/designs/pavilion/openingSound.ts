/** A short breath of air and two bell tones, generated locally on tap. */
export function playPavilionSound() {
  let context: AudioContext | undefined;
  const stop = () => {
    if (context && context.state !== "closed") void context.close().catch(() => {});
  };
  try {
    const ctx = new AudioContext();
    context = ctx;
    void ctx.resume().catch(stop);
    const now = ctx.currentTime;
    const air = ctx.createBufferSource();
    air.buffer = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
    const samples = air.buffer.getChannelData(0);
    for (let i = 0; i < samples.length; i++) samples[i] = Math.random() * 2 - 1;
    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(420, now);
    filter.frequency.linearRampToValueAtTime(1050, now + 1.35);
    const wind = ctx.createGain();
    wind.gain.setValueAtTime(0, now);
    wind.gain.linearRampToValueAtTime(0.09, now + 1.2);
    wind.gain.linearRampToValueAtTime(0, now + 2.3);
    air.connect(filter).connect(wind).connect(ctx.destination);
    air.start(now + 0.3);

    for (const [frequency, delay] of [[784, 0.38], [1175, 1.05]]) {
      const tone = ctx.createOscillator();
      const bell = ctx.createGain();
      tone.frequency.value = frequency;
      const start = now + delay;
      bell.gain.setValueAtTime(0, start);
      bell.gain.linearRampToValueAtTime(0.023, start + 0.025);
      bell.gain.exponentialRampToValueAtTime(0.0001, start + 1.8);
      tone.connect(bell).connect(ctx.destination);
      tone.start(start);
      tone.stop(start + 1.85);
    }
  } catch {
    // Audio can be unavailable in embedded browsers. Keep the invitation usable.
    stop();
  }
  const timer = window.setTimeout(stop, 3000);
  return () => {
    window.clearTimeout(timer);
    stop();
  };
}
