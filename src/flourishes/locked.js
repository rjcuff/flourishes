import { during, hop } from '../engine/motion.js';
import { box, circle, cut, line, move, solid } from '../engine/shapes.js';

// The shackle lifts and clicks home, and the key turns with it.
export const locked = {
  name: 'locked', color: '#0ea5c6', length: 1000, impact: 230,
  sounds: [[0, 'unlock', 0.4, 10], [220, 'lock', 0.9, [10, 14, 45]]],
  draw(time, id) {
    const up = during(time, 0, 110, 'out') * (1 - during(time, 140, 230, 'in'));
    const dip = hop(time, 228, 270, 420);
    const key = `${solid(circle(32, 38, 3.6))}${line('M32 39v5.5', { width: 4 })}`;
    return `<g ${move({ y: 1.6 * dip })}><g ${move({ y: -6 * up })}>${line('M21 31V20.5a11 11 0 0 1 22 0V31', { width: 5.5 })}</g>
      ${cut(id, solid(box(11.5, 27, 41, 28, 8)), `<g ${move({ turn: -90 * up, from: [32, 40.5] })}>${key}</g>`)}</g>`;
  },
};
