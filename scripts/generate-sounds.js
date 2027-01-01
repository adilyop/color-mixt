// Synthesizes the game sounds and the background music, so that they are original: `node scripts/generate-sounds.js`.
const fs = require('fs');
const path = require('path');

const RATE = 22050;
const OUTPUT = path.join(__dirname, '..', 'assets', 'sounds');

/** A tone gliding from one pitch to another, with a soft attack and a fading tail. */
function tone({ from, to, seconds, harmonics }) {
  const samples = new Int16Array(Math.round(RATE * seconds));
  const total = harmonics.reduce((sum, level) => sum + level, 0);
  let phase = 0;
  for (let i = 0; i < samples.length; i++) {
    const t = i / samples.length;
    phase += (2 * Math.PI * (from + (to - from) * t)) / RATE;
    const wave = harmonics.reduce((sum, level, n) => sum + level * Math.sin((n + 1) * phase), 0);
    const envelope = Math.min(1, i / (RATE * 0.005)) * (1 - t) ** 2;
    samples[i] = Math.round((wave / total) * envelope * 0.8 * 32767);
  }
  return samples;
}

/** Mono 16-bit PCM WAV file. */
function wav(samples) {
  const data = Buffer.from(samples.buffer);
  const header = Buffer.alloc(44);
  header.write('RIFF', 0);
  header.writeUInt32LE(36 + data.length, 4);
  header.write('WAVEfmt ', 8);
  header.writeUInt32LE(16, 16);
  header.writeUInt16LE(1, 20); // PCM
  header.writeUInt16LE(1, 22); // channels
  header.writeUInt32LE(RATE, 24);
  header.writeUInt32LE(RATE * 2, 28); // bytes per second
  header.writeUInt16LE(2, 32); // bytes per sample
  header.writeUInt16LE(16, 34); // bits per sample
  header.write('data', 36);
  header.writeUInt32LE(data.length, 40);
  return Buffer.concat([header, data]);
}

const SOUNDS = {
  // Bright and rising, like a drop falling into water.
  good: { from: 620, to: 1100, seconds: 0.13, harmonics: [1, 0.2] },
  // Lower and falling. The harmonics keep it audible on small phone speakers.
  mistake: { from: 290, to: 170, seconds: 0.28, harmonics: [1, 0.6, 0.4, 0.2] },
};

const CHORD_SECONDS = 4;
/** One chord per line, with the few melody notes played over it: [second in the chord, Hz]. */
const BARS = [
  { chord: [261.63, 329.63, 392.0], melody: [[0.5, 659.25], [2.5, 783.99]] },
  { chord: [220.0, 261.63, 329.63], melody: [[1.0, 523.25], [3.0, 659.25]] },
  { chord: [174.61, 220.0, 261.63], melody: [[0.5, 880.0], [2.0, 698.46]] },
  { chord: [196.0, 246.94, 293.66], melody: [[1.0, 587.33], [2.5, 493.88]] },
];
// Well below the 0.8 peak of the effects, which must stay in the foreground.
const MUSIC_PEAK = 0.2;

/**
 * A calm loop. Notes still ringing at the end are written over the beginning, so the file
 * repeats without a cut or a click.
 */
function music() {
  const length = RATE * CHORD_SECONDS * BARS.length;
  const mix = new Float64Array(length);
  const add = (at, hertz, seconds, level, envelope) => {
    const start = Math.round(at * RATE);
    const count = Math.round(seconds * RATE);
    for (let i = 0; i < count; i++) {
      const phase = (2 * Math.PI * hertz * i) / RATE;
      const wave = Math.sin(phase) + 0.25 * Math.sin(2 * phase);
      mix[(start + i) % length] += wave * level * envelope(i / RATE, seconds);
    }
  };
  // Each chord fades into the next one over a second.
  const swell = (time, seconds) => Math.sin((Math.PI / 2) * Math.min(1, time, seconds - time)) ** 2;
  const pluck = (time, seconds) => Math.min(1, time / 0.02) * (1 - time / seconds) ** 3;

  BARS.forEach(({ chord, melody }, bar) => {
    const at = bar * CHORD_SECONDS;
    chord.forEach((hertz) => add(at, hertz, CHORD_SECONDS + 1, 1, swell));
    melody.forEach(([offset, hertz]) => add(at + offset, hertz, 2, 1.2, pluck));
  });

  const peak = mix.reduce((max, value) => Math.max(max, Math.abs(value)), 0);
  return Int16Array.from(mix, (value) => Math.round((value / peak) * MUSIC_PEAK * 32767));
}

fs.mkdirSync(OUTPUT, { recursive: true });
for (const [name, shape] of Object.entries(SOUNDS)) {
  fs.writeFileSync(path.join(OUTPUT, `${name}.wav`), wav(tone(shape)));
}
fs.writeFileSync(path.join(OUTPUT, 'music.wav'), wav(music()));
