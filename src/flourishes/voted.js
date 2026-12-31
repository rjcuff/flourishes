import { during, hop, spring } from '../engine/motion.js';
import { line, move, solid } from '../engine/shapes.js';

const ARROW = 'M32 11 52 32H41v17a3 3 0 0 1-3 3H26a3 3 0 0 1-3-3V32H12z';

// Ducks, jumps up a step, and lights up on the way.
export const voted = {
  name: 'voted', color: '#ff7a3d', length: 1150, impact: 100, keeps: true, toggles: true,
  sounds: [[95, 'pick', 0.9, 20], [330, 'tick', 0.5, 10]],
  draw(time, id, fill) {
    const duck = during(time, 0, 95, 'out') - during(time, 95, 150);
    const jump = hop(time, 100, 200, 340);
    const land = time < 340 ? 0 : 1 - spring(time - 340, 2.6, 0.34);
    const wide = 1 + 0.06 * duck - 0.07 * jump + 0.1 * land;
    const high = 1 - 0.1 * duck + 0.1 * jump - 0.14 * land;
    return `<g ${move({ y: -10 * jump, wide, high, from: [32, 52] })}>${line(ARROW)}<g ${move({ wide: 0.4 + 0.6 * fill, from: [32, 34] })} opacity="${Math.min(1, 2 * fill)}">${solid(ARROW, { corner: 4 })}</g></g>`;
  },
};
