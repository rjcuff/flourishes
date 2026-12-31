import { during, hop, spring } from '../engine/motion.js';
import { box, circle, cut, line, move, solid } from '../engine/shapes.js';

const HAIR = 'M24.5 38h15l5.5 16.5h-26z';
const DUST = [[21, 53, 3, 0], [13, 49, 2.3, 45], [16, 56, 1.9, 80]];

// The broom swings back, and one stroke takes the dust with it.
export const cleared = {
  name: 'cleared', color: '#2fb58c', length: 1150, impact: 170,
  sounds: [[0, 'tap', 0.3, 8], [165, 'send', 0.8, 18]],
  draw(time, id) {
    const back = during(time, 0, 150, 'out') * (1 - during(time, 150, 290, 'in'));
    const stroke = during(time, 150, 290, 'in') - (time > 330 ? spring(time - 330, 1.5, 0.62) : 0);
    // The hair is soft, so it comes after the stick.
    const late = during(time, 40, 190, 'out') * (1 - during(time, 190, 330, 'in')) - (during(time, 200, 330, 'in') - (time > 400 ? spring(time - 400, 1.7, 0.5) : 0)) * (time > 200 ? 1 : 0);
    const dust = DUST.map(([x, y, size, wait]) => {
      const gone = during(time, 220 + wait, 620 + wait, 'out');
      const grown = during(time, 0, 120, 'out') * (1 - during(time, 420 + wait, 620 + wait, 'linear'));
      return `<g ${move({ x: grown > 0 ? -17 * gone : 0, y: -9 * hop(time, 220 + wait, 380 + wait, 620 + wait), wide: grown, from: [x, y] })}>${solid(circle(x, y, size))}</g>`;
    }).join('');
    return `${dust}<g ${move({ x: 5 + 3 * back - 5 * stroke, turn: 30 - 17 * back + 21 * stroke, from: [36, 12] })}>${line('M32 9v21', { width: 5.5 })}
      <g ${move({ turn: -9 * late, high: 1 - 0.08 * hop(time, 200, 290, 480), from: [32, 34] })}>${solid(box(23, 29.5, 18, 6.5, 2.5))}${cut(id, solid(HAIR, { corner: 3 }), line('M29 46 27.8 58M35 46 36.2 58', { width: 3 }))}</g></g>`;
  },
};
