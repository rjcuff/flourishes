import { during, hit, hop, spring } from '../engine/motion.js';
import { line, move } from '../engine/shapes.js';

// The arrow walks out and is gone. The door swings after it, and the next one steps up.
export const exited = {
  name: 'exited', color: '#e8784a', length: 1050, impact: 130,
  sounds: [[0, 'tap', 0.4, 8], [125, 'open', 0.8, 14], [430, 'close', 0.7, 18]],
  draw(time) {
    const back = during(time, 0, 120, 'out') * (1 - during(time, 120, 220, 'in'));
    const out = during(time, 120, 380, 'in');
    const isNext = time > 400;
    const step = spring(time - 480, 1.9, 0.62);
    const stretch = 0.16 * hop(time, 130, 260, 400);
    const door = hit(time - 435, 2.4, 0.3) * (1 - during(time, 750, 1000, 'linear'));
    return `<g ${move({ x: -5 * door, wide: 1 - 0.03 * back, from: [12, 32] })}>${line('M29.5 11.5H20a8 8 0 0 0-8 8v25a8 8 0 0 0 8 8h9.5', { width: 5.5 })}</g>
      <g opacity="${(isNext ? during(time, 480, 600, 'linear') : 1 - during(time, 250, 380, 'linear')).toFixed(2)}" ${move({ x: isNext ? -13 * (1 - step) : 20 * out - 6 * back, wide: 1 + stretch - 0.1 * back, high: 1 - 0.7 * stretch, from: [54, 32] })}>${line('M28.5 32H53M43.5 22.5 53 32l-9.5 9.5', { width: 5.5 })}</g>`;
  },
};
