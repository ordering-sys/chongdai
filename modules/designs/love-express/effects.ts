/**
 * The opening's three small sounds, made here from noise and plain tones (no recording is fetched): the dry clack of
 * the punch, the soft release of its spring and one distant whistle. Off until the guest asks for them, and never
 * louder than the couple's song. Without Web Audio, or when the browser says no, there is simply silence.
 */
type Times = { punch: number; release: number; whistle: number };

export function playEffects({ punch, release, whistle }: Times) {
  let context: AudioContext | undefined;
  try {
    const c = (context = new AudioContext()), start = c.currentTime + 0.02, out = c.createGain();
    out.gain.value = 0.5;
    out.connect(c.destination);
    const hiss = c.createBuffer(1, c.sampleRate * 0.4, c.sampleRate), data = hiss.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
    const burst = (at: number, long: number, pitch: number, loud: number, sharp: number) => {
      const noise = c.createBufferSource(), band = c.createBiquadFilter(), g = c.createGain();
      noise.buffer = hiss;
      band.type = "bandpass"; band.frequency.value = pitch; band.Q.value = sharp;
      g.gain.setValueAtTime(loud, start + at); g.gain.exponentialRampToValueAtTime(0.0001, start + at + long);
      noise.connect(band).connect(g).connect(out);
      noise.start(start + at); noise.stop(start + at + long);
    };
    burst(punch, 0.05, 2600, 0.9, 1.2);
    burst(punch + 0.012, 0.09, 700, 0.6, 2);
    burst(release, 0.16, 4200, 0.12, 0.8);
    const far = c.createBiquadFilter(), g = c.createGain();
    far.type = "lowpass"; far.frequency.value = 1100;
    g.gain.setValueAtTime(0.0001, start + whistle); g.gain.linearRampToValueAtTime(0.05, start + whistle + 0.18); g.gain.setValueAtTime(0.05, start + whistle + 0.6); g.gain.exponentialRampToValueAtTime(0.0001, start + whistle + 1.3);
    far.connect(g).connect(out);
    for (const pitch of [392, 466, 587]) {
      const tone = c.createOscillator();
      tone.type = "triangle"; tone.frequency.setValueAtTime(pitch * 0.96, start + whistle); tone.frequency.linearRampToValueAtTime(pitch, start + whistle + 0.2);
      tone.connect(far); tone.start(start + whistle); tone.stop(start + whistle + 1.35);
    }
    window.setTimeout(() => void c.close(), (whistle + 1.8) * 1000);
  } catch { /* No sound, then. */ }
  return () => { if (context && context.state !== "closed") void context.close(); };
}
