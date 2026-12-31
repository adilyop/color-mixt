// Synthesizes the game sounds, so that they are original: `node scripts/generate-sounds.js`.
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

fs.mkdirSync(OUTPUT, { recursive: true });
for (const [name, shape] of Object.entries(SOUNDS)) {
  fs.writeFileSync(path.join(OUTPUT, `${name}.wav`), wav(tone(shape)));
}
