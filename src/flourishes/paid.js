import { during, hit, hop, mix, spring } from '../engine/motion.js';
import { box, cut, line, move, solid, squash, tint } from '../engine/shapes.js';

const FRONT = 'M8 33a7 7 0 0 1 7-7h34a7 7 0 0 1 7 7v14a8 8 0 0 1-8 8H16a8 8 0 0 1-8-8z';

// The card jumps out of the wallet, drops back in, and the clasp snaps.
export const paid = {
  name: 'paid', color: '#2ebd63', length: 1350, impact: 80,
  sounds: [[75, 'pick', 0.7, 12], [505, 'success', 0.9, [14, 80, 30]]],
  draw(time, id, fill) {
    const calm = 1 - during(time, 800, 1300, 'linear');
    const crouch = time < 80 ? 0.1 * during(time, 0, 80, 'out') : 0.1 * (1 - spring(time - 80, 3, 0.45)) * (1 - during(time, 420, 480));
    const gulp = 0.13 * hop(time, 495, 545, 640) - 0.06 * hop(time, 600, 720, 900);
    const out = during(time, 80, 290, 'out') * (1 - during(time, 340, 505, 'in'));
    const card = move({ y: -20 * out, turn: 13 * out, from: [30, 40] });
    const clasp = move({ x: 3 * hit(time - 510, 4, 0.2) * calm, wide: 1 + 0.25 * hop(time, 505, 560, 720), from: [50, 40] });
    const front = solid(FRONT);
    return `<g ${move({ ...squash(crouch + gulp), turn: 5 * hit(time - 80, 2, 0.24) * calm })}>
      ${cut(`${id}-card`, `<g ${card}>${solid(box(13, 14, 36, 26, 5))}</g>`, `${solid(FRONT, { corner: 5 })}<g ${card}>${line('M10 21.5h42', { width: 4.5 })}</g>`).replace('fill="currentColor" mask', `fill="${tint('#ffc53d', fill)}" opacity="${mix(0.5, 1, fill).toFixed(2)}" mask`)}
      ${cut(id, front, `<g ${clasp}>${solid(box(41, 34, 20, 12, 6))}</g>`)}
      <g ${clasp}><g opacity="${fill.toFixed(2)}">${solid(box(41, 34, 20, 12, 6), { color: '#fff' })}</g>${solid('M48.5 37.5a2.5 2.5 0 1 1 0 5a2.5 2.5 0 1 1 0-5z')}</g></g>`;
  },
};
