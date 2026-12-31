import { during, hop } from '../engine/motion.js';
import { circle, cut, line, move, solid, weigh } from '../engine/shapes.js';

// The key goes in, turns over, and comes back out.
export const granted = {
  name: 'granted', color: '#8bc34a', length: 1000, impact: 190,
  sounds: [[0, 'key', 0.5, 10], [185, 'unlock', 0.8, [24, 36, 12]]],
  draw(time, id) {
    const push = during(time, 0, 100, 'out') * (1 - during(time, 420, 700));
    const over = hop(time, 90, 190, 330);
    return `<g ${move(weigh(time, { hit: 100, size: 0.05, turn: 0 }))}><g ${move({ turn: -45 })}><g ${move({ x: 8 * push, high: 1 - 0.72 * over })}>
      ${line('M29 32h24.5M42.5 32v7M51.5 32v8.5', { width: 5.5 })}${cut(id, solid(circle(18.5, 32, 12)), solid(circle(15.5, 32, 4)))}</g></g></g>`;
  },
};
