import { during, hop } from '../engine/motion.js';
import { TONE, box, line, move, solid } from '../engine/shapes.js';

// Rolls down once and leaves a coat of paint, then goes back up over it.
export const painted = {
  name: 'painted', color: '#e667b0', length: 1200, impact: 110,
  sounds: [[0, 'tap', 0.3, 8], [105, 'open', 0.8, 16], [560, 'close', 0.5, 10]],
  draw(time) {
    const lift = hop(time, 0, 80, 130);
    const down = during(time, 90, 380) * (1 - during(time, 440, 760));
    const coat = 1 - during(time, 800, 1120, 'linear');
    const long = coat > 0 ? 17 * during(time, 90, 380) : 0;
    const lean = 6 * hop(time, 90, 230, 430) - 5 * hop(time, 440, 580, 800);
    return `<g opacity="${time > 90 ? (TONE * coat).toFixed(2) : 0}">${solid(box(11.5, 11, 31, 11 + long, 4))}</g>
      <g ${move({ y: 15 * down - 3 * lift })}>${solid(box(9, 9, 36, 14, 5))}
      <g ${move({ turn: lean, from: [45, 16] })}>${line('M46 16h3.5a4.5 4.5 0 0 1 4.5 4.5v4a4.5 4.5 0 0 1-4.5 4.5h-13a4.5 4.5 0 0 0-4.5 4.5V37', { width: 5 })}${solid(box(27.5, 37.5, 9, 18, 4))}</g></g>`;
  },
};
