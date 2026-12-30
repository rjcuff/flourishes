import { CUES } from './cues.js';

const own = new Map(); // name -> cue
const listeners = new Set();

// Adds sounds of your own. One with the name of a sound that is already there takes its place, everywhere.
//   addSounds({ tap: { samples: [left, right], sampleRate: 48000, loudness: 0.3, buzz: 8 } })
//   samples   a Float32Array for every channel, or a function that returns them the first time it is needed
//   vary      how much higher or lower it can be every time, 0.03 if left out. 0 for a sound that has to be in tune
export function addSounds(sounds) {
  for (const [name, sound] of Object.entries(sounds)) {
    own.set(name, sound);
    for (const listener of listeners) listener(name);
  }
}

export const onSoundAdded = (listener) => { listeners.add(listener); };

export function getCue(name) {
  if (own.has(name)) return own.get(name);
  if (Object.hasOwn(CUES, name)) return CUES[name];
  throw new Error(`There is no sound "${name}". There is: ${[...new Set([...Object.keys(CUES), ...own.keys()])].join(', ')}.`);
}
