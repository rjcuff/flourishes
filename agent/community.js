import { checkFlourish } from './check.js';
import { fromData } from '../src/engine/fromData.js';

// What a shared flourish may hold. Anything else is refused, because it runs in other people's browsers.
const TEXT = { title: 30, about: 60 };
const KEYS = ['name', 'title', 'about', 'by', 'color', 'length', 'impact', 'sounds', 'parts'];
const EASES = ['linear', 'in', 'out', 'inOut', 'settle'];
const LIMITS = { x: [-64, 64], y: [-64, 64], turn: [-720, 720], wide: [0, 2], high: [0, 2], seen: [0, 1], draw: [0, 1] };
const PATH = /^[MmLlHhVvCcSsQqTtAaZz\d\s,.-]{1,2000}$/;

const isObject = (value) => typeof value === 'object' && value !== null && !Array.isArray(value);
const isBetween = (value, [low, high]) => typeof value === 'number' && value >= low && value <= high;
const getOthers = (value, allowed) => Object.keys(value).filter((key) => !allowed.includes(key));

function checkShape(shape, where) {
  if (!isObject(shape)) return [`${where} needs to be an object with a shape.`];
  const { shape: path, kind = 'solid', width = 5, corner = 0 } = shape;
  return [
    !(typeof path === 'string' && PATH.test(path)) && `${where}: shape needs to be the d of an svg path, up to 2000 characters.`,
    !['solid', 'line'].includes(kind) && `${where}: kind is solid or line.`,
    !isBetween(width, [1, 20]) && `${where}: width goes from 1 to 20.`,
    !isBetween(corner, [0, 20]) && `${where}: corner goes from 0 to 20.`,
  ].filter(Boolean);
}

function checkMoves(moves, length, where) {
  if (!Array.isArray(moves) || moves.length > 24) return [`${where}: moves needs to be a list of up to 24.`];
  let last = 0;
  return moves.flatMap((move, i) => {
    const place = `${where}, move ${i + 1}`;
    if (!isObject(move)) return [`${place} needs to be an object.`];
    const { at, ease = 'inOut', ...changes } = move;
    const isLater = typeof at === 'number' && at > last && at <= length;
    if (isLater) last = at;
    return [
      !isLater && `${place}: at needs to be later than the move before it, and inside the length.`,
      !EASES.includes(ease) && `${place}: ease is one of ${EASES.join(', ')}.`,
      ...Object.entries(changes).map(([key, value]) => (
        LIMITS[key] ? !isBetween(value, LIMITS[key]) && `${place}: ${key} goes from ${LIMITS[key].join(' to ')}.` : `${place}: there is no ${key}. There is: ${Object.keys(LIMITS).join(', ')}.`
      )),
    ].filter(Boolean);
  });
}

function checkPart(part, i, length) {
  const where = `Part ${i + 1}`;
  if (!isObject(part)) return [`${where} needs to be an object.`];
  const { holes = [], moves = [], around = [32, 32], tone = false } = part;
  const others = getOthers(part, ['shape', 'kind', 'width', 'corner', 'tone', 'around', 'holes', 'moves']);
  return [
    ...others.map((key) => `${where}: there is no ${key}.`),
    ...checkShape(part, where),
    ...(Array.isArray(holes) && holes.length <= 8 ? holes.flatMap((hole, at) => checkShape(hole, `${where}, hole ${at + 1}`)) : [`${where}: holes needs to be a list of up to 8 shapes.`]),
    ...checkMoves(moves, length, where),
    ...(Array.isArray(around) && around.length === 2 && around.every((value) => isBetween(value, [-32, 96])) ? [] : [`${where}: around needs to be a point, like [32, 32].`]),
    ...(typeof tone === 'boolean' ? [] : [`${where}: tone is true or false.`]),
  ];
}

function isLink(value) {
  try { return new URL(value).protocol === 'https:'; } catch { return false; }
}

// What is wrong with a shared flourish, in plain words. Empty if it is fine.
export function checkShared(data) {
  if (!isObject(data)) return ['It needs to be one object.'];
  const { by, sounds, length, impact, parts } = data;
  const problems = getOthers(data, KEYS).map((key) => `There is no ${key}. There is: ${KEYS.join(', ')}.`);
  for (const [key, most] of Object.entries(TEXT)) {
    if (typeof data[key] !== 'string' || !data[key].trim() || data[key].length > most) problems.push(`${key} needs to be text, up to ${most} characters.`);
  }
  if (!isObject(by) || typeof by.name !== 'string' || !by.name.trim() || by.name.length > 40) problems.push('by needs your name, like { "name": "Ada", "link": "https://ada.dev" }.');
  else if (by.link !== undefined && !isLink(by.link)) problems.push('The link in by needs to start with https://.');
  if (!isBetween(length, [200, 3000])) problems.push('length goes from 200 to 3000 ms.');
  if (!isBetween(impact, [0, 3000])) problems.push('impact needs to be the moment of the hit in ms.');
  if (!Array.isArray(sounds) || sounds.length > 6 || !sounds.every(Array.isArray)) problems.push('sounds needs to be a list of up to 6, like [[0, "tap", 0.4]].');
  if (!Array.isArray(parts) || parts.length === 0 || parts.length > 12) problems.push('parts needs to be a list of 1 to 12.');
  else problems.push(...parts.flatMap((part, i) => checkPart(part, i, length)));
  // Only what is safe to draw is drawn.
  return problems.length > 0 ? problems : checkFlourish(fromData(data));
}

export const sharedStarter = {
  name: 'my-flourish',
  title: 'My flourish',
  about: 'What it does, in a few words',
  by: { name: 'Your name', link: 'https://example.com' },
  color: '#4a7dff',
  length: 900,
  impact: 140,
  sounds: [[0, 'tap', 0.4, 10], [135, 'pop', 0.9, 16]],
  parts: [{
    shape: 'M32 9a23 23 0 1 1 0 46a23 23 0 1 1 0-46z',
    holes: [{ shape: 'M32 23v18M23 32h18', kind: 'line' }],
    moves: [{ at: 140, wide: 0.88, high: 0.88, turn: -12, ease: 'out' }, { at: 800, wide: 1, high: 1, turn: 0, ease: 'settle' }],
  }],
};

// Opens GitHub with the file filled in. GitHub makes the pull request, so nobody needs git for it.
export const getShareLink = (repository, data) => (
  `${repository}/new/main/community?${new URLSearchParams({ filename: `${data.name}.json`, value: `${JSON.stringify(data, null, 2)}\n` })}`
);
