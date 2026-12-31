import { during, hop, mix, spring } from '../engine/motion.js';
import { box, cut, line, move, solid } from '../engine/shapes.js';

// The flap lifts, the letter looks out, and it shuts again.
export const mailed = {
  name: 'mailed', color: '#4d94ff', length: 1000, impact: 30,
  sounds: [[0, 'open', 0.5, 10], [365, 'close', 0.9, 22]],
  draw(time, id) {
    const open = spring(time, 1.9, 0.6) * (1 - during(time, 230, 375, 'in'));
    const land = hop(time, 368, 420, 640);
    const point = mix(36, 21, open) + 2 * land;
    const letter = `<g ${move({ y: -11 * open })}>${solid(box(16, 18, 32, 24, 5))}</g>`;
    return `${cut(`${id}-letter`, letter, solid(box(4, 14, 56, 44, 6))).replace('fill="currentColor" mask', 'fill="#ffb224" mask')}
      <g ${move({ wide: 1 - 0.03 * open + 0.05 * land, high: 1 + 0.07 * open - 0.08 * land, turn: -4 * open, from: [32, 50] })}>${cut(id, solid(box(9, 16, 46, 34, 8)), line(`M9 18.5L29 ${point.toFixed(2)}Q32 ${(point + 2.4).toFixed(2)} 35 ${point.toFixed(2)}L55 18.5`, { width: 4.5 }))}</g>`;
  },
};
