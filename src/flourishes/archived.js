import { during, hop, mix } from '../engine/motion.js';
import { box, cut, line, move, solid, TONE } from '../engine/shapes.js';

const BIN = 'M12.5 29h39v18.5a7 7 0 0 1-7 7h-25a7 7 0 0 1-7-7z';

// The lid lifts, a page slides in, and the lid comes down on it.
export const archived = {
  name: 'archived', color: '#e0903a', length: 1100, impact: 330,
  sounds: [[0, 'open', 0.4, 10], [325, 'close', 0.9, 26]],
  draw(time, id) {
    const open = during(time, 0, 110, 'out') * (1 - during(time, 235, 330, 'in'));
    const inside = time > 250 ? 0 : during(time, 70, 245, 'in');
    const seen = time > 250 ? 0 : during(time, 40, 100, 'out');
    const dip = hop(time, 328, 380, 580);
    return `<g opacity="${TONE * seen}" ${move({ y: mix(-10, 16, inside) })}>${solid(box(22, 6, 20, 20, 4))}</g>
      <g ${move({ y: 0.6 * dip, wide: 1 + 0.06 * dip, high: 1 - 0.1 * dip, from: [32, 54] })}>${cut(id, solid(BIN), line('M26.5 39h11'))}
      <g ${move({ y: -9 * open, turn: -17 * open, from: [14, 20] })}>${solid(box(9, 13, 46, 12, 4.5))}</g></g>`;
  },
};
