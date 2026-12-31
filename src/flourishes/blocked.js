import { during, hit, hop } from '../engine/motion.js';
import { circle, line, move } from '../engine/shapes.js';

// The bar pulls back, and slams shut across the ring.
export const blocked = {
  name: 'blocked', color: '#ee4b4b', length: 950, impact: 180,
  sounds: [[0, 'tap', 0.3, 8], [175, 'stop', 0.9, 28]],
  draw(time) {
    const bar = time < 100 ? 1 - during(time, 0, 95, 'out') : during(time, 110, 185, 'in');
    const calm = 1 - during(time, 550, 900, 'linear');
    const jolt = hit(time - 180, 3.2, 0.22) * calm;
    const push = hop(time, 175, 215, 400);
    return `<g ${move({ x: 2.6 * jolt, y: 2.6 * jolt, turn: -9 * during(time, 0, 100, 'out') * (1 - during(time, 110, 185, 'in')) + 5 * jolt, wide: 1 + 0.05 * push, high: 1 - 0.05 * push })}>${line(circle(32, 32, 20.5), { width: 6 })}
      ${line('M17.8 17.8 46.2 46.2', { width: 6, draw: bar })}</g>`;
  },
};
