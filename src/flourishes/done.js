import { during, hop, spring } from '../engine/motion.js';
import { circle, cut, line, move, solid, weigh } from '../engine/shapes.js';

const DISC = circle(32, 32, 23);

// Gathers itself, opens up, and the check is written while it does.
export const done = {
  name: 'done', color: '#2ebd63', length: 1200, impact: 150, keeps: true,
  sounds: [[0, 'pick', 0.5, 10], [145, 'success', 0.9, [12, 80, 24]]],
  draw(time, id) {
    const size = time < 150 ? 1 - 0.09 * during(time, 0, 150) : 0.91 + 0.09 * spring(time - 150, 2.2, 0.32);
    const check = time < 150 ? 1 - during(time, 0, 90, 'out') : during(time, 165, 400, 'out');
    return `<g ${move(weigh(time, { hit: 150, size: 0.1, turn: 4 }))}><g ${move({ wide: size, turn: -9 * hop(time, 150, 260, 520) })}>${cut(id, solid(DISC), line('M22 33l7 7 13.5-14.5', { width: 5.5, draw: check }))}</g></g>`;
  },
};
