import { during, hop } from '../engine/motion.js';
import { circle, cut, line, move, solid } from '../engine/shapes.js';

const PIN = 'M32 7.5A17.5 17.5 0 0 1 49.5 25c0 11.5-10.5 18-15.7 25a2.2 2.2 0 0 1-3.6 0C25 43 14.5 36.5 14.5 25A17.5 17.5 0 0 1 32 7.5z';

// The pin jumps, comes down on its spot, and the ground gives in.
export const located = {
  name: 'located', color: '#ff5a4f', length: 950, impact: 220,
  sounds: [[0, 'pick', 0.5, 10], [215, 'drop', 0.9, 24]],
  draw(time, id) {
    const up = during(time, 0, 120, 'out') * (1 - during(time, 130, 220, 'in'));
    const land = hop(time, 218, 280, 500);
    return `<g opacity="0.35" ${move({ wide: 1 - 0.45 * up + 0.3 * land, high: 1, from: [32, 55.5] })}>${line('M21.5 55.5h21', { width: 4.5 })}</g>
      <g ${move({ y: -12 * up + land, wide: 1 - 0.04 * up + 0.12 * land, high: 1 + 0.06 * up - 0.16 * land, from: [32, 51] })}>${cut(id, solid(PIN), `<g ${move({ wide: 1 + 0.3 * land, from: [32, 25] })}>${solid(circle(32, 25, 6.2))}</g>`)}</g>`;
  },
};
