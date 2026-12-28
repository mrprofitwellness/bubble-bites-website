// Short, quiet sounds made on the spot, so there are no files to load.
// They only ever play after a tap, a key press or a pull.

let audio: AudioContext | null = null;
let noise: AudioBuffer | null = null;
let crackle: AudioBuffer | null = null;
/** Everything that belongs to one wrapper being opened, so closing it can silence the rest */
let opening: GainNode | null = null;

/** Browsers keep sound off until the visitor touches something. Call this first from a tap or a press. */
export function wakeSound() {
  try {
    audio ??= new AudioContext();
    void audio.resume();
    if (noise) return;
    const { sampleRate } = audio;
    noise = audio.createBuffer(1, sampleRate, sampleRate);
    crackle = audio.createBuffer(1, sampleRate, sampleRate);
    const n = noise.getChannelData(0);
    const c = crackle.getChannelData(0);
    let level = 0;
    for (let i = 0; i < n.length; i++) {
      n[i] = Math.random() * 2 - 1;
      // Foil sounds like many tiny snaps, each one fading at once
      if (Math.random() < 0.0022) level = 0.15 + Math.random() ** 2 * 0.85;
      level *= 0.992;
      c[i] = n[i] * level;
    }
  } catch {
    audio = null; // No sound on this device: everything still moves
  }
}

type Burst = { from: AudioBuffer | null; at: number; length: number; volume: number; type: BiquadFilterType; hz: number; to?: number; q?: number };

function burst({ from, at, length, volume, type, hz, to = hz, q = 0.7 }: Burst, out?: AudioNode) {
  if (!audio || !from) return;
  const source = audio.createBufferSource();
  source.buffer = from;
  source.loop = true;
  const filter = audio.createBiquadFilter();
  filter.type = type;
  filter.Q.value = q;
  filter.frequency.setValueAtTime(hz, at);
  filter.frequency.exponentialRampToValueAtTime(to, at + length);
  const gain = audio.createGain();
  gain.gain.setValueAtTime(0.0001, at);
  gain.gain.exponentialRampToValueAtTime(volume, at + Math.min(0.02, length / 4));
  gain.gain.exponentialRampToValueAtTime(0.0001, at + length);
  source.connect(filter).connect(gain).connect(out ?? audio.destination);
  source.start(at, Math.random() * 0.9);
  source.stop(at + length);
}

function tone(at: number, from: number, to: number, length: number, volume: number, out?: AudioNode) {
  if (!audio) return;
  const osc = audio.createOscillator();
  osc.frequency.setValueAtTime(from, at);
  osc.frequency.exponentialRampToValueAtTime(to, at + length * 0.7);
  const gain = audio.createGain();
  gain.gain.setValueAtTime(0.0001, at);
  gain.gain.exponentialRampToValueAtTime(volume, at + 0.008);
  gain.gain.exponentialRampToValueAtTime(0.0001, at + length);
  osc.connect(gain).connect(out ?? audio.destination);
  osc.start(at);
  osc.stop(at + length);
}

/** One close of the scissors: two thin blades meeting, and the foil giving way */
export function snip() {
  if (!audio) return;
  const t = audio.currentTime;
  burst({ from: noise, at: t, length: 0.05, volume: 0.09, type: "bandpass", hz: 3200, to: 6500, q: 2 });
  burst({ from: noise, at: t + 0.055, length: 0.035, volume: 0.16, type: "bandpass", hz: 5600, q: 3 });
  burst({ from: crackle, at: t + 0.02, length: 0.12, volume: 0.35, type: "highpass", hz: 2200 });
}

/** A soft bubble pop, for anything that goes into the box */
export function pop() {
  if (audio) tone(audio.currentTime, 320, 880, 0.13, 0.16);
}

/** The bar sliding out of its foil, in time with the "slide-out" steps in globals.css */
export function slideOut() {
  hush();
  if (!audio) return;
  const t = audio.currentTime;
  opening = audio.createGain();
  opening.connect(audio.destination);
  // The mouth of the wrapper opening, then two pulls
  burst({ from: crackle, at: t, length: 0.3, volume: 0.4, type: "highpass", hz: 1500 }, opening);
  for (const [at, length] of [[0.3, 0.32], [0.76, 0.36], [1.24, 0.3]]) {
    burst({ from: crackle, at: t + at, length, volume: 0.6, type: "highpass", hz: 1100, to: 2600 }, opening);
    burst({ from: noise, at: t + at, length, volume: 0.035, type: "bandpass", hz: 700, to: 1900 }, opening);
  }
  tone(t + 1.5, 300, 940, 0.16, 0.2, opening); // out it comes
  tone(t + 2.06, 190, 75, 0.16, 0.3, opening); // and lands
}

/** Stops whatever is left of the opening */
export function hush() {
  opening?.disconnect();
  opening = null;
}
