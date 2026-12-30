import freeCues from './cues.js';

const NUMBER = /-?\d*\.?\d+/g;
const HEX = /^#[0-9a-f]{6}$/i;

// Compares the numbers in two drawings. Returns the biggest difference, or null if other things are drawn.
function getDifference(a, b) {
  if (a.replace(NUMBER, '') !== b.replace(NUMBER, '')) return null;
  const ends = b.match(NUMBER) ?? [];
  return Math.max(0, ...(a.match(NUMBER) ?? []).map((value, i) => Math.abs(value - ends[i])));
}

const LONGEST_BUZZ = 60; // ms. Longer than this feels like a phone call
const isBuzz = (buzz = 0) => {
  const times = [buzz].flat();
  return times.length <= 7 && times.every((time, i) => time >= 0 && time <= (i % 2 === 0 ? LONGEST_BUZZ : 200));
};

function checkSounds(sounds, length, cues) {
  if (!Array.isArray(sounds) || sounds.length === 0) return ['It has no sounds. Give it a list like [[0, "tap", 0.4]].'];
  return sounds.flatMap(([at, cue, force = 1, buzz]) => [
    !cues.includes(cue) && `There is no sound "${cue}". There is: ${cues.join(', ')}.`,
    !(at >= 0 && at < length) && `The sound "${cue}" is at ${at} ms, which is outside of the flourish.`,
    !isBuzz(buzz) && `The buzz of "${cue}" needs to be a number of ms up to ${LONGEST_BUZZ}, or a list like [10, 60, 20].`,
    !(force > 0 && force <= 1) && `The force of "${cue}" is ${force}. It goes from 0 to 1.`,
  ].filter(Boolean));
}

// What is wrong with a flourish, in plain words. Empty if it is fine.
// cues are the sounds there are. A pack has its own.
export function checkFlourish(flourish, { cues = freeCues } = {}) {
  const { name, color, length, impact, loop, sounds, draw, isLogo } = flourish ?? {};
  if (typeof draw !== 'function') return ['It needs a draw(time, id, colors) that returns svg as text.'];
  const problems = [];
  if (!/^[a-z][a-z0-9-]*$/.test(name ?? '')) problems.push('Its name needs to be in small letters, like cart-added.');
  if (!HEX.test(color) && !(isLogo && color === 'currentColor')) problems.push('color needs to look like #ff4469.');
  if (!(length > 0)) return [...problems, 'length needs to be a number of ms.'];
  if (!(impact >= 0 && impact <= length)) problems.push('impact needs to be the moment of the hit in ms, inside the length.');
  problems.push(...checkSounds(sounds, length, cues));

  const at = (time) => String(draw(time, 'check', time < impact ? 0 : 1));
  try {
    for (let time = 0; time <= length; time += 10) {
      if (/NaN|undefined|Infinity/.test(at(time))) { problems.push(`The drawing breaks at ${time} ms: there is a NaN or undefined in it.`); break; }
    }
    if (/ id="(?!check)/.test(at(0))) problems.push('Start the id of every mask and clip path with the id you get, or two icons on one page will share them.');
    const end = getDifference(String(draw(0, 'check', 1)), at(length));
    if (end === null || end > 1.5) problems.push('It ends in another pose than it starts, so it will jump. Let the last spring settle, or make it longer.');
    if (loop) {
      const seam = getDifference(at(loop[0]), at(loop[1]));
      if (seam === null || seam > 1.5) problems.push('The loop does not end where it starts.');
    }
    const first = [10, 30, 50, 70, 90].some((time) => at(time) !== at(0));
    if (!first) problems.push('Nothing moves in the first 90 ms, so a press feels late.');
  } catch (error) {
    problems.push(`draw stopped with: ${error.message}`);
  }
  if (sounds?.length > 0 && impact >= 0 && !sounds.some(([time]) => Math.abs(time - impact) <= 30)) {
    problems.push(`No sound is on the hit. Put one about 5 ms before ${impact} ms.`);
  }
  return problems;
}
