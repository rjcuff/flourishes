import { during, hit, hop } from '../engine/motion.js';
import { line, move } from '../engine/shapes.js';

// The arrow takes a run-up, goes in, and the door feels it.
export const entered = {
  name: 'entered', color: '#2bb3a3', length: 950, impact: 30,
  sounds: [[20, 'tap', 0.5, 8], [245, 'close', 0.8, 18]],
  draw(time) {
    const back = during(time, 0, 130, 'out') * (1 - during(time, 130, 230, 'in'));
    const inside = during(time, 130, 250, 'in') * (1 - during(time, 330, 640));
    const door = hit(time - 245, 2.4, 0.3) * (1 - during(time, 600, 900, 'linear'));
    const stretch = 0.14 * hop(time, 140, 220, 290);
    return `<g ${move({ x: -6 * back + 11 * inside, wide: 1 + stretch - 0.1 * back, high: 1 - 0.7 * stretch, from: [35, 32] })}>${line('M10 32h24M25.5 22.5 35 32l-9.5 9.5', { width: 5.5 })}</g>
      <g ${move({ x: 6 * door })}>${line('M34.5 11.5H44a8 8 0 0 1 8 8v25a8 8 0 0 1-8 8h-9.5', { width: 5.5 })}</g>`;
  },
};
