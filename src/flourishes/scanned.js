import { during, hop } from '../engine/motion.js';
import { box, line, move, solid } from '../engine/shapes.js';

const CORNERS = 'M10 21v-4a7 7 0 0 1 7-7h4M43 10h4a7 7 0 0 1 7 7v4M54 43v4a7 7 0 0 1-7 7h-4M21 54h-4a7 7 0 0 1-7-7v-4';
const BLOCKS = [[21, 21, 9.5], [34.5, 21, 9.5], [21, 34.5, 9.5], [36.8, 36.8, 5]];

// The corners close in, a line runs down over the code, and every block answers.
export const scanned = {
  name: 'scanned', color: '#1fb3a0', length: 1000, impact: 90,
  sounds: [[0, 'tap', 0.3, 8], [85, 'pick', 0.7, 10], [455, 'success', 0.6, 14]],
  draw(time) {
    const near = during(time, 0, 100, 'out') * (1 - during(time, 440, 520, 'in')) - 0.45 * hop(time, 500, 570, 760);
    const beam = 13 + 38 * during(time, 100, 440) * (time < 500 ? 1 : 0);
    const seen = during(time, 90, 140, 'linear') * (1 - during(time, 400, 470, 'linear'));
    const blocks = BLOCKS.map(([x, y, size], i) => {
      const at = 100 + 340 * (0.3 + 0.4 * ((y - 21) / 14)) + 25 * (i % 2);
      const jump = 0.24 * hop(time, at, at + 60, at + 240) - 0.12 * during(time, 0, 100, 'out') * (1 - during(time, at - 20, at));
      return `<g ${move({ wide: 1 + jump, from: [x + size / 2, y + size / 2] })}>${solid(box(x, y, size, size, 2.6))}</g>`;
    }).join('');
    return `<g ${move({ wide: 1 - 0.09 * near })}>${line(CORNERS, { width: 5.5 })}</g>${blocks}<g opacity="${seen.toFixed(2)}" ${move({ y: beam - 32 })}>${line('M12 32h40', { width: 3.6 })}</g>`;
  },
};
