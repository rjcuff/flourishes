import { during, hit, hop } from '../engine/motion.js';
import { box, circle, cut, line, move, solid } from '../engine/shapes.js';

const CAB = 'M39.5 24h7.8a5 5 0 0 1 4.2 2.3l5.2 8a5 5 0 0 1 .8 2.7V42a4 4 0 0 1-4 4h-14z';
const WHEELS = [18, 45.5];

// It rolls back, sets off with its nose up, and leaves a little dust.
export const shipped = {
  name: 'shipped', color: '#f0873c', length: 1250, impact: 150,
  sounds: [[0, 'wind', 0.5, 10], [145, 'open', 0.9, 22], [430, 'tick', 0.5, 8]],
  draw(time, id) {
    const back = during(time, 0, 140, 'out') * (1 - during(time, 140, 260, 'in'));
    const go = during(time, 150, 330, 'out') * (1 - during(time, 480, 900));
    const nose = hit(time - 140, 1.9, 0.26) * (1 - during(time, 700, 1150, 'linear'));
    const shake = 0.9 * Math.sin(time / 16) * hop(time, 160, 260, 620);
    const x = -4 * back + 6 * go;
    const holes = WHEELS.map((at) => solid(circle(at, 47, 8.7))).join('');
    const puffs = [[5, 48, 3.6, 170], [0, 44, 2.6, 230]].map(([px, py, size, start]) => {
      const far = during(time < 800 ? time : 0, start, start + 420, 'out');
      return `<g ${move({ x: -9 * far, y: -5 * far, wide: 0.3 + 0.9 * far, from: [px, py] })} opacity="${far > 0 ? (0.6 * (1 - far)).toFixed(2) : 0}">${solid(circle(px, py, size))}</g>`;
    }).join('');
    return `${puffs}<g ${move({ x })}><g ${move({ y: shake, turn: -5 * nose, from: [18, 47] })}>${cut(id, solid(box(6, 15, 30.5, 31, 5.5)) + solid(CAB), holes)}</g>
      ${WHEELS.map((at) => solid(circle(at, 47, 5.8))).join('')}</g>`;
  },
};
