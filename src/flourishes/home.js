import { during, hit, hop } from '../engine/motion.js';
import { box, cut, line, move, solid, squash, tint } from '../engine/shapes.js';

const DOOR = 'M26 56V42a6 6 0 0 1 12 0v14z';
const ROOF = 'M11 31 29.2 14.2a4.2 4.2 0 0 1 5.6 0L53 31';

// The house jumps, its roof comes down late, and somebody opens the door.
export const home = {
  name: 'home', color: '#3f9bff', length: 1500, impact: 60,
  sounds: [[50, 'pick', 0.6, 12], [295, 'drop', 0.7, 18], [440, 'open', 0.45, 0]],
  draw(time, id, fill) {
    const gulp = 0.09 * hop(time, 0, 60, 120) - 0.09 * hop(time, 90, 190, 295) + 0.12 * hop(time, 290, 340, 450) - 0.05 * hop(time, 420, 510, 650);
    const up = hop(time, 80, 190, 295);
    const roof = -7 * hop(time, 130, 260, 400) + 2 * hop(time, 395, 430, 540);
    const open = during(time, 430, 640, 'out') * (1 - during(time, 1080, 1300));
    const top = `<g ${move({ y: roof, turn: 5 * hop(time, 130, 270, 420), from: [32, 24] })}>`;
    return `<g ${move({ ...squash(gulp), y: -6 * up, turn: 3 * hit(time - 80, 2, 0.25) * (1 - during(time, 700, 1200, 'linear')) })}>
      ${cut(id, solid(box(15, 23, 34, 32, 6)) + solid('M20 27 32 16 44 27z', { corner: 4 }), `${solid(DOOR)}${top}${line(ROOF, { width: 11.5 })}</g>`)}
      <g opacity="${fill.toFixed(2)}">${solid(DOOR, { color: '#ffd45c' })}<g ${move({ wide: 1 - 0.78 * open, from: [26, 48] })}>${solid(DOOR, { color: '#1f5fb8' })}${line('M34.5 47v.1', { width: 2.6, color: '#ffd45c' })}</g></g>
      ${top}${line(ROOF, { width: 7, color: tint('#ff6b5e', fill) })}</g></g>`;
  },
};
