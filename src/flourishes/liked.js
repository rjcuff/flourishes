import { during, hop, spring } from '../engine/motion.js';
import { line, move, solid } from '../engine/shapes.js';

const HEART = 'M32 53C20 45 10 36.5 10 25.5 10 18.3 15.4 13 22 13c4.2 0 7.8 2.2 10 5.8C34.2 15.2 37.8 13 42 13c6.6 0 12 5.3 12 12.5C54 36.5 44 45 32 53z';

// A small breath in, one soft beat, and an echo of it.
export const liked = {
  name: 'liked', color: '#ff4d6d', length: 1100, impact: 80, keeps: true, toggles: true,
  sounds: [[75, 'like', 0.9, [10, 60, 20]]],
  draw(time, id, fill) {
    const size = time < 80 ? 1 - 0.1 * during(time, 0, 80, 'out') : 0.9 + 0.1 * spring(time - 80, 3, 0.42);
    const echo = during(time, 90, 560, 'out');
    return `<g opacity="${time > 90 ? 0.4 * (1 - echo) : 0}" ${move({ wide: 0.95 + 0.42 * echo })}>${solid(HEART)}</g>
      <g ${move({ wide: size, high: size + 0.03 * hop(time, 80, 150, 320) })}>${line(HEART)}<g ${move({ wide: 0.5 + 0.52 * fill })} opacity="${fill}">${solid(HEART)}</g></g>`;
  },
};
