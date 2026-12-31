import { during, hit, hop } from '../engine/motion.js';
import { box, circle, cut, move, solid, weigh } from '../engine/shapes.js';

// The camera wakes up, looks left and right, and its light goes on.
export const joined = {
  name: 'joined', color: '#2fc073', length: 1100, impact: 100,
  sounds: [[0, 'tap', 0.4, 0], [95, 'receive', 0.9, [14, 60, 16]]],
  draw(time, id) {
    const duck = during(time, 0, 95, 'out') - during(time, 95, 160);
    const look = hit(time - 90, 2, 0.22) * (1 - during(time, 700, 1000, 'linear'));
    const light = hop(time, 170, 240, 480) + 0.8 * hop(time, 480, 540, 760);
    return `<g ${move(weigh(time, { hit: 95, size: 0.09, turn: 0 }))}><g ${move({ wide: 1 - 0.05 * duck + 0.06 * hop(time, 95, 190, 440), turn: -5 * look, from: [24, 48] })}>${cut(id, solid(box(8, 17, 33, 30, 9)), `<g ${move({ wide: 1 + 0.35 * light, from: [18, 26.5] })}>${solid(circle(18, 26.5, 3.2))}</g>`)}
      <g ${move({ x: 3.5 * look - 2 * duck, high: 1 + 0.16 * look, from: [46, 32] })}>${solid('M47 29.5 54 24.5v15L47 34.5z', { corner: 5 })}</g></g></g>`;
  },
};
