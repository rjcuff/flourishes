import { during, hop, spring } from '../engine/motion.js';
import { box, circle, cut, line, move, solid } from '../engine/shapes.js';

// The shackle lifts and tilts, clicks home, and the key turns.
export const locked = {
  name: 'locked', color: '#0ea5c6', length: 1000, impact: 30,
  sounds: [[0, 'unlock', 0.4, 10], [355, 'lock', 0.9, [10, 14, 45]]],
  draw(time, id) {
    const up = spring(time, 1.9, 0.6) * (1 - during(time, 225, 365, 'in'));
    const land = hop(time, 358, 410, 640);
    const key = `${solid(circle(32, 38, 3.6))}${line('M32 39v5.5', { width: 4 })}`;
    return `<g ${move({ wide: 1 - 0.02 * up + 0.05 * land, high: 1 + 0.03 * up - 0.08 * land, from: [32, 55] })}><g ${move({ y: -5 * up, turn: -11 * up, from: [21, 30] })}>${line('M21 31V20.5a11 11 0 0 1 22 0V31', { width: 5.5 })}</g>
      ${cut(id, solid(box(11.5, 27, 41, 28, 8)), `<g ${move({ turn: -90 * during(time, 0, 170, 'out') * (1 - during(time, 340, 480, 'inOut')), from: [32, 40.5] })}>${key}</g>`)}</g>`;
  },
};
