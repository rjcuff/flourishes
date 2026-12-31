import { during, hop, spring } from '../engine/motion.js';
import { line, move, weigh } from '../engine/shapes.js';

const turnOver = (time, start) => (time < start + 90 ? 1 - during(time, start, start + 90, 'in') : spring(time - start - 90, 2.3, 0.34));

// One sign turns over, and the other one answers.
export const translated = {
  name: 'translated', color: '#16b3a6', length: 1200, impact: 100,
  sounds: [[0, 'tap', 0.4, 0], [95, 'key', 0.7, 14], [225, 'notch', 0.7, 18]],
  draw(time) {
    const first = turnOver(time, 0);
    const second = turnOver(time, 130);
    return `<g ${move(weigh(time, { hit: 100, size: 0.06, turn: 0 }))}><g ${move({ wide: Math.max(0.05, first), high: 1, y: -4 * hop(time, 0, 90, 260), from: [22, 23] })}>${line('M10 16.5h24M22 10.5v6M29.5 16.5c-1.5 8.5-8.5 15.5-18 18M15.5 22.5c2.5 6 8 10 14.5 12', { width: 4.5 })}</g>
      <g ${move({ wide: Math.max(0.05, second), high: 1, y: -4 * hop(time, 130, 220, 390), from: [43, 42] })}>${line('M32.5 53.5 43 29.5l10.5 24M36.5 46h13', { width: 5 })}</g></g>`;
  },
};
