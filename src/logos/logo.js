import { during } from '../engine/motion.js';
import { move, solid } from '../engine/shapes.js';

// A company logo. It belongs to the company, so its shape and its colors are never touched:
// pose(time) can only move it, or make all of it bigger or smaller. No turning, stretching or fading.
//   art(id)      the logo in the middle of 64 by 64. Black and white ones are in currentColor
//   extra(time)  the fun around it, never on it for long, and gone again at the end
// plain is the same logo without the extra. That is what effect={false} shows.
export function logo({ art, pose, extra, ...rest }) {
  const draw = (time, id) => {
    const { x = 0, y = 0, size = 1 } = pose(time);
    return `<g ${move({ x, y, wide: size })}>${typeof art === 'string' ? art : art(id)}</g>`;
  };
  const plain = { ...rest, isLogo: true, keeps: true, draw };
  return { ...plain, draw: (time, id) => draw(time, id) + extra(time), plain };
}

// A small shape around a logo, drawn around 0 0. With a size of 0 it is not there.
export function bit(path, { x, y, size = 1, high = size, turn = 0, color = 'currentColor', seen = 1 }) {
  const place = high === 0 ? move({ wide: 0, from: [0, 0] }) : move({ x, y, wide: size, high, turn, from: [0, 0] });
  return `<g ${place} opacity="${high === 0 ? 0 : seen}">${solid(path, { color })}</g>`;
}

// Comes up fast, stays, and goes again: from 0 to 1 and back to 0.
export const visit = (time, start, end, leave = 160) => during(time, start, start + 90, 'out') * (1 - during(time, end - leave, end, 'in'));

// A ring that runs out from behind the logo.
export const ring = (time, start, { from = 25, to = 33, color = 'currentColor', length = 380 } = {}) => {
  const share = during(time, start, start + length, 'out');
  const isThere = time > start && share < 1;
  return `<circle cx="32" cy="32" r="${from}" fill="none" stroke="${color}" ${move({ wide: 1 + (to / from - 1) * share })} stroke-width="${isThere ? Math.round(300 * (1 - share)) / 100 : 0}" opacity="${isThere ? 0.7 : 0}"/>`;
};
