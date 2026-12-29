const ATTACK = 0.0004; // seconds. Starting any faster than this would add a crackle.
const QUIET = 6.9; // after this many fades a layer is 1000 times softer, so it is over
const END_FADE = 0.003; // seconds

// Turns the layers of a cue into sound: a list of numbers between -1 and 1, the loudest being
// exactly 1 or -1. random is a function like Math.random.
export function renderSound(layers, sampleRate, random) {
  const seconds = Math.max(...layers.map(({ at = 0, rise = 0, fade }) => (at + rise + fade * QUIET) / 1000)) + ATTACK;
  const samples = new Float32Array(Math.ceil(seconds * sampleRate));
  for (const layer of layers) {
    if (layer.noise) addNoise(samples, layer, sampleRate, random);
    else addTone(samples, layer, sampleRate);
  }
  return finish(samples, sampleRate);
}

function getVolume(time, { rise = 0, fade, level }) {
  const riseTime = Math.max(ATTACK, rise / 1000);
  const past = Math.max(0, time - rise / 1000); // how long it has been dying out
  return level * Math.min(1, time / riseTime) * Math.exp((-past * 1000) / fade);
}

// How far a sliding sound has come, from 0 to 1.
function getProgress(time, { rise = 0, fade }) {
  return 1 - Math.exp((-time * 1000) / (rise + fade));
}

function addTone(samples, layer, sampleRate) {
  const { at = 0, tone, bend = tone } = layer;
  const start = Math.round((at / 1000) * sampleRate);
  let turn = 0; // where the wave is, so a bending pitch has no jumps
  for (let i = start; i < samples.length; i++) {
    const time = (i - start) / sampleRate;
    const pitch = tone + (bend - tone) * getProgress(time, layer);
    turn += (2 * Math.PI * pitch) / sampleRate;
    samples[i] += Math.sin(turn) * getVolume(time, layer);
  }
}

// Two simple filters after each other. One takes out what is too high, the other too low.
function addNoise(samples, layer, sampleRate, random) {
  const { at = 0, noise, slide = noise } = layer;
  const start = Math.round((at / 1000) * sampleRate);
  const getShare = (edge, progress) => (
    1 - Math.exp((-2 * Math.PI * (noise[edge] + (slide[edge] - noise[edge]) * progress)) / sampleRate)
  );
  let lowShare = getShare(0, 0);
  let highShare = getShare(1, 0);
  let smooth = 0;
  let smoother = 0;
  for (let i = start; i < samples.length; i++) {
    const time = (i - start) / sampleRate;
    if (layer.slide) {
      const progress = getProgress(time, layer);
      lowShare = getShare(0, progress);
      highShare = getShare(1, progress);
    }
    smooth += (random() * 2 - 1 - smooth) * highShare;
    smoother += (smooth - smoother) * lowShare;
    samples[i] += (smooth - smoother) * 2 * getVolume(time, layer);
  }
}

function finish(samples, sampleRate) {
  const loudest = samples.reduce((most, sample) => Math.max(most, Math.abs(sample)), 0) || 1;
  const fadeLength = END_FADE * sampleRate;
  return samples.map((sample, i) => (
    (sample / loudest) * Math.min(1, (samples.length - 1 - i) / fadeLength)
  ));
}
