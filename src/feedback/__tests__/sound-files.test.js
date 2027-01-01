/* global it, expect, __dirname */
const { readFileSync } = require('fs');
const { join } = require('path');

/** Samples of a generated file, after its 44-byte WAV header. */
function samples(name) {
  const file = readFileSync(join(__dirname, '../../../assets/sounds', `${name}.wav`));
  return Array.from({ length: (file.length - 44) / 2 }, (_, i) => file.readInt16LE(44 + i * 2));
}

const peak = (values) => values.reduce((max, v) => Math.max(max, Math.abs(v)), 0);
const step = (from, to) => Math.abs(to - from);

it('keeps the music well below the effects', () => {
  const music = peak(samples('music'));
  expect(music).toBeLessThan(peak(samples('good')) / 2);
  expect(music).toBeLessThan(peak(samples('mistake')) / 2);
});

it('loops the music without a jump', () => {
  const music = samples('music');
  const largestStep = music.slice(1).reduce((max, v, i) => Math.max(max, step(music[i], v)), 0);
  expect(step(music[music.length - 1], music[0])).toBeLessThanOrEqual(largestStep);
});
