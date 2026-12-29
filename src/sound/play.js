import { CUES } from './cues.js';
import { playSound } from './speaker.js';

const SHORTEST_BUZZ = 10; // ms. Most phones do not get their motor going any faster than this

// Plays a sound, and buzzes in the same moment. buzz is a number of ms, a list like [10, 60, 20],
// which is buzz, pause, buzz, or 0 for none. Left out, it is the one that goes with the sound.
export function play(name, { force = 0.7, buzz } = {}) {
  if (!Object.hasOwn(CUES, name)) throw new Error(`There is no sound "${name}". There is: ${Object.keys(CUES).join(', ')}.`);
  playSound(name, force);
  vibrate(buzz ?? getPattern(CUES[name].buzz, force));
}

// Android phones can vibrate from code. An iPhone can not, see tapBuzz.js. Anything else stays still.
function vibrate(pattern) {
  if (!pattern || typeof navigator === 'undefined' || !navigator.vibrate) return;
  if (!navigator.userActivation?.hasBeenActive) return; // the browser would refuse, and complain
  navigator.vibrate(pattern);
}

// A harder press buzzes longer. The pauses in between stay the same.
export const getPattern = (pattern, force) => [pattern].flat().map((time, i) => (
  i % 2 === 0 ? Math.max(SHORTEST_BUZZ, Math.round(time * (0.7 + 0.5 * force))) : time
));
