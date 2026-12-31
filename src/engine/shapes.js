// How a flourish is drawn. Everything here returns svg as text, so it also works on a server.
// It is all in currentColor: the player turns that from the text color into the color of the flourish.

import { during, spring } from './motion.js';

export const TONE = 0.35; // the opacity of the quieter parts

const round = (value) => Math.round(value * 100) / 100;

// Moves, turns and squashes around a point.
export const move = ({ x = 0, y = 0, turn = 0, wide = 1, high = wide, from = [32, 32] }) => (
  `transform="translate(${round(x + from[0])} ${round(y + from[1])}) rotate(${round(turn)}) scale(${round(wide)} ${round(high)}) translate(${-from[0]} ${-from[1]})"`
);

// A filled shape. corner rounds one with sharp corners.
export const solid = (path, { corner = 0, color = 'currentColor' } = {}) => (
  `<path d="${path}" fill="${color}" ${corner ? `stroke="${color}" stroke-width="${corner}" stroke-linejoin="round"` : ''}/>`
);

// A line. draw goes from 0 to 1 while it is being drawn.
export const line = (path, { width = 5, draw = 1, color = 'currentColor' } = {}) => (
  `<path d="${path}" fill="none" stroke="${color}" stroke-width="${round(width)}" stroke-linecap="round" stroke-linejoin="round" pathLength="1" stroke-dasharray="${round(Math.max(0, draw))} 2" opacity="${draw > 0.01 ? 1 : 0}"/>`
);

// Cuts holes out of something. Draw both with solid() and line(), in any color.
export const cut = (id, shape, holes) => (
  `<mask id="${id}-cut" maskUnits="userSpaceOnUse" x="-32" y="-32" width="128" height="128"><g color="#fff">${shape}</g><g color="#000">${holes}</g></mask><rect x="-32" y="-32" width="128" height="128" fill="currentColor" mask="url(#${id}-cut)"/>`
);

export const circle = (x, y, radius) => `M${x} ${y - radius}a${radius} ${radius} 0 1 1 0 ${radius * 2}a${radius} ${radius} 0 1 1 0-${radius * 2}z`;
export const box = (x, y, width, height, corner) => (
  `M${x + corner} ${y}h${width - 2 * corner}a${corner} ${corner} 0 0 1 ${corner} ${corner}v${height - 2 * corner}a${corner} ${corner} 0 0 1-${corner} ${corner}h${2 * corner - width}a${corner} ${corner} 0 0 1-${corner}-${corner}v${2 * corner - height}a${corner} ${corner} 0 0 1 ${corner}-${corner}z`
);

// Lower and wider, or taller and thinner, around the point it stands on. It always stays the same size.
export const squash = (amount, from = [32, 54]) => ({ high: 1 - amount, wide: 1 / (1 - amount), from });

// What gives an icon its weight: it goes down until the hit, springs up taller, and tilts a moment later.
export function weigh(time, { hit = 80, size = 0.12, turn = 3, from = [32, 54] } = {}) {
  const down = time < hit ? during(time, 0, hit, 'out') : 1 - spring(time - hit, 2.7, 0.2);
  const late = time < hit ? during(time, 0, hit, 'out') : 1 - spring(time - hit - 45, 2.4, 0.24);
  return { ...squash(size * down, from), turn: -turn * late };
}
