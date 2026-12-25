let audio: AudioContext | null = null;

/** The short, quiet crackle of a wrapper tearing. Made on the spot, so there is no sound file to load. */
export function crinkle() {
  try {
    audio ??= new AudioContext();
    void audio.resume();
    const length = 0.45;
    const buffer = audio.createBuffer(1, audio.sampleRate * length, audio.sampleRate);
    const samples = buffer.getChannelData(0);
    let level = 0;
    for (let i = 0; i < samples.length; i++) {
      // Foil sounds like many tiny snaps, each one fading at once
      if (Math.random() < 0.004) level = 0.3 + Math.random() * 0.7;
      level *= 0.994;
      samples[i] = (Math.random() * 2 - 1) * level * (1 - i / samples.length);
    }
    const source = audio.createBufferSource();
    source.buffer = buffer;
    const filter = audio.createBiquadFilter();
    filter.type = "highpass";
    filter.frequency.value = 1800;
    const volume = audio.createGain();
    volume.gain.value = 0.22;
    source.connect(filter).connect(volume).connect(audio.destination);
    source.start();
  } catch {
    // No sound on this device: the wrapper still tears
  }
}
