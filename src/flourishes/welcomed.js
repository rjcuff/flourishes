import { during, hit, hop } from '../engine/motion.js';
import { circle, move, solid } from '../engine/shapes.js';

// The head hops up to say hello, and the shoulders catch it.
export const welcomed = {
  name: 'welcomed', color: '#5b8cff', length: 1050, impact: 40,
  sounds: [[30, 'pick', 0.6, 10], [335, 'drop', 0.7, 16]],
  draw(time) {
    const up = hop(time, 30, 190, 340);
    const land = hop(time, 335, 385, 560);
    const tilt = hit(time - 40, 1.7, 0.24) * (1 - during(time, 600, 1000, 'linear'));
    return `<g ${move({ wide: 1 - 0.04 * up + 0.05 * land, high: 1 + 0.07 * up - 0.12 * land, from: [32, 55] })}>${solid('M32 36.5c11.6 0 20.5 6.7 20.5 15.2a3.3 3.3 0 0 1-3.3 3.3H14.8a3.3 3.3 0 0 1-3.3-3.3c0-8.5 8.9-15.2 20.5-15.2z')}</g>
      <g ${move({ y: -8 * up + 3 * land, turn: 9 * tilt, wide: 1 - 0.03 * up + 0.06 * land, high: 1 + 0.05 * up - 0.08 * land, from: [32, 31] })}>${solid(circle(32, 20.5, 11.5))}</g>`;
  },
};
