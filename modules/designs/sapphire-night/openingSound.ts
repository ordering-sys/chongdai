/** A pair of soft bronze strikes, synthesized on tap. No external audio request. */
export function playSapphireChime() {
  let context: AudioContext | undefined;
  const stop = () => {
    if (context && context.state !== "closed") void context.close().catch(() => {});
  };
  try {
    const ctx = new AudioContext();
    context = ctx;
    void ctx.resume().catch(stop);
    const now = ctx.currentTime;
    for (const [delay, note] of [[0.12, 587], [0.74, 880]]) {
      // Inharmonic overtones fade before the fundamental, like a struck gong.
      for (const [ratio, gain, decay] of [[1, 0.026, 2], [1.48, 0.009, 1.1], [2.71, 0.004, 0.45]]) {
        const tone = ctx.createOscillator();
        const envelope = ctx.createGain();
        const start = now + delay;
        tone.frequency.value = note * ratio;
        envelope.gain.setValueAtTime(0, start);
        envelope.gain.linearRampToValueAtTime(gain, start + 0.018);
        envelope.gain.exponentialRampToValueAtTime(0.00001, start + decay);
        tone.connect(envelope).connect(ctx.destination);
        tone.start(start);
        tone.stop(start + decay);
      }
    }
  } catch {
    // Embedded browsers may block Web Audio. Opening must still work.
    stop();
  }
  const timer = window.setTimeout(stop, 3000);
  return () => {
    window.clearTimeout(timer);
    stop();
  };
}
