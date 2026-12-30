import { getCue, onSoundAdded } from './ownSounds.js';
import { renderSound } from './renderSound.js';
import { getTired } from './tired.js';

const TAKES = 4; // versions of every sound, so the same one never plays twice in a row
const PITCH_CHANGE = 0.03; // up to 3% higher or lower
const LOUDNESS_CHANGE = 0.1;
const QUIET_TIME = 1500; // ms
const TOO_LATE = 120; // ms. A sound that had to wait longer than this no longer fits.
const SHORTEST_GAP = 14; // ms between two of the same sound. Any closer turns into a buzz.
const DULLEST = 1500; // Hz. A soft touch loses everything above this.
const BRIGHTEST = 15000;

let context = null;
let waiting = null;
let isMuted = false;
const sounds = new Map(); // name -> { takes, next, lastPlayed, heat }
const muteListeners = new Set();

// Browsers only allow sound after a press, and an iPhone only once the finger lets go. So every
// press tries to wake it up, until it is awake. It also falls asleep after a phone call.
const WAKING = ['pointerdown', 'pointerup', 'touchend', 'click', 'keydown'];
if (typeof window !== 'undefined') {
  for (const type of WAKING) window.addEventListener(type, wakeUp, { capture: true, passive: true });
}

function wakeUp() {
  if (isMuted) return;
  context ??= createContext();
  if (context && context.state !== 'running') context.resume().catch(() => {}); // the next press tries again
}

function createContext() {
  const AudioContext = window.AudioContext ?? window.webkitAudioContext;
  if (!AudioContext) return null;
  // Ambient: your music keeps playing, and the silent switch of an iPhone also silences this.
  if (navigator.audioSession) navigator.audioSession.type = 'ambient';

  const newContext = new AudioContext({ latencyHint: 'interactive' });
  newContext.addEventListener('statechange', () => {
    if (newContext.state !== 'running' || !waiting) return;
    const { name, force, time } = waiting;
    waiting = null;
    if (performance.now() - time < TOO_LATE) playSound(name, force);
  });
  return newContext;
}

// A sound that someone added is there already. Ours is made here, a little different every time.
function addTake(name, takes) {
  const { layers, samples, sampleRate = context.sampleRate } = getCue(name);
  const channels = layers ? [renderSound(layers, sampleRate, Math.random)] : typeof samples === 'function' ? samples() : samples;
  const buffer = context.createBuffer(channels.length, channels[0].length, sampleRate);
  channels.forEach((channel, i) => buffer.getChannelData(i).set(channel));
  takes.push(buffer);
}
const wantsMore = ([name, { takes }]) => takes.length < (getCue(name).layers ? TAKES : 1);
onSoundAdded((name) => sounds.delete(name));

// Making a sound takes a few ms. So a page only makes the ones it plays, and only one version of them.
function getSound(name) {
  let sound = sounds.get(name);
  if (!sound) {
    sound = { takes: [], next: 0, lastPlayed: -Infinity, heat: 0 };
    sounds.set(name, sound);
    addTake(name, sound.takes);
  }
  return sound;
}

// The other versions come when it has been quiet for a while, one at a time, so nothing on the screen has to wait.
let timer;
function makeMoreLater() {
  clearTimeout(timer);
  timer = setTimeout(() => {
    const next = [...sounds].find(wantsMore);
    if (!next || !context) return;
    addTake(next[0], next[1].takes);
    makeMoreLater();
  }, QUIET_TIME);
}

// Has the sounds ready before they are needed. Call it when a finger comes down.
export function prepareSounds(names) {
  if (context && !isMuted) names.forEach(getSound);
}

// force goes from 0 to 1: a soft touch is quieter and duller.
export function playSound(name, force) {
  if (isMuted || !context) return;
  const now = performance.now();
  if (context.state !== 'running') {
    waiting = { name, force, time: now };
    return;
  }
  const cue = getCue(name);
  const sound = getSound(name);
  if (now - sound.lastPlayed < SHORTEST_GAP) return;
  const { heat, share } = getTired(sound.heat, now - sound.lastPlayed);
  sound.heat = heat;
  sound.lastPlayed = now;
  makeMoreLater();

  const source = context.createBufferSource();
  source.buffer = sound.takes[sound.next % sound.takes.length];
  sound.next += 1;
  source.playbackRate.value = vary(cue.vary ?? PITCH_CHANGE);

  const filter = context.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.value = DULLEST + (BRIGHTEST - DULLEST) * force ** 2;
  filter.Q.value = 0.5;

  const volume = context.createGain();
  volume.gain.value = (cue.loudness ?? 0.3) * (0.35 + 0.65 * force) * vary(LOUDNESS_CHANGE) * share;

  source.connect(filter).connect(volume).connect(context.destination);
  source.start();
}

const vary = (change) => 1 + (Math.random() * 2 - 1) * change;

export function setMuted(newMuted) {
  if (newMuted === isMuted) return;
  isMuted = newMuted;
  waiting = null;
  if (isMuted) context?.suspend();
  else wakeUp();
  for (const listener of muteListeners) listener(isMuted);
}

export function getMuted() {
  return isMuted;
}

// Calls listener(isMuted) on every change. Returns a function that stops it.
export function onMutedChange(listener) {
  muteListeners.add(listener);
  return () => muteListeners.delete(listener);
}
