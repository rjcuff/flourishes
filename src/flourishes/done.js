import { during, spring } from '../engine/motion.js';
import { circle, cut, line, move, solid } from '../engine/shapes.js';

const DISC = circle(32, 32, 23);

// Gathers itself, opens up, and the check is written while it does.
export const done = {
  name: 'done', color: '#2ebd63', length: 1200, impact: 150, keeps: true,
  sounds: [[0, 'pick', 0.5, 10], [145, 'success', 0.9, [12, 80, 24]]],
  draw(time, id) {
    const size = time < 150 ? 1 - 0.13 * during(time, 0, 150) : 0.87 + 0.13 * spring(time - 150, 2.8, 0.5);
    const check = time < 150 ? 1 - during(time, 0, 90, 'out') : during(time, 165, 400, 'out');
    const echo = during(time, 160, 640, 'out');
    return `<g opacity="${time > 160 ? 0.35 * (1 - echo) : 0}" ${move({ wide: 0.95 + 0.38 * echo })}>${solid(DISC)}</g>
      <g ${move({ wide: size })}>${cut(id, solid(DISC), line('M22 33l7 7 13.5-14.5', { width: 5.5, draw: check }))}</g>`;
  },
};
