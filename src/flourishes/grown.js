import { during, spring } from '../engine/motion.js';
import { box, move, solid } from '../engine/shapes.js';

const BARS = [[10, 17], [26, 28], [42, 42]];

// The bars duck, and shoot up one after another.
export const grown = {
  name: 'grown', color: '#22b573', length: 1100, impact: 130,
  sounds: [[125, 'tick', 0.6, 10], [215, 'tick', 0.7, 12], [305, 'pop', 0.9, 20]],
  draw(time) {
    return BARS.map(([x, tall], i) => {
      const start = 100 + 90 * i;
      const down = 0.62 * during(time, 0, 100, 'out');
      const size = time < start ? 1 - down : 0.38 + 0.62 * spring(time - start, 2.3, 0.36);
      const thin = 1 - 0.35 * (size - 1);
      return `<g ${move({ wide: Math.min(1.12, thin), from: [x + 6, 54] })}>${solid(box(x, 54 - tall * size, 12, tall * size, 3.2))}</g>`;
    }).join('');
  },
};
