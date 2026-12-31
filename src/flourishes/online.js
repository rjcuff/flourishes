import { during, hop, spring } from '../engine/motion.js';
import { circle, line, move, solid, weigh } from '../engine/shapes.js';

const WAVES = ['M22 38.5a14 14 0 0 1 20 0', 'M12.5 28.5a27.3 27.3 0 0 1 39 0'];

// The dot hops, and sends out its waves one after another.
export const online = {
  name: 'online', color: '#2fb5f0', length: 1100, impact: 190,
  sounds: [[0, 'tap', 0.4, 0], [185, 'receive', 0.8, [14, 60, 12]]],
  draw(time) {
    const jump = hop(time, 0, 100, 190);
    const land = hop(time, 185, 225, 360);
    const waves = WAVES.map((path, i) => {
      const start = 190 + 110 * i;
      const isOld = time < 150;
      const size = isOld ? 1 - 0.3 * during(time, 20, 140, 'in') : 0.55 + 0.45 * spring(time - start, 2.1, 0.42);
      const seen = isOld ? 1 - during(time, 20, 130, 'out') : during(time, start, start + 60, 'linear');
      return `<g ${move({ wide: size, from: [32, 49] })} opacity="${seen.toFixed(2)}">${line(path, { width: 5.5 })}</g>`;
    }).join('');
    return `<g ${move(weigh(time, { hit: 100, size: 0.05, turn: 0 }))}>${waves}<g ${move({ y: -6 * jump, wide: 1 + 0.2 * land, high: 1 - 0.18 * land, from: [32, 54] })}>${solid(circle(32, 49, 5))}</g></g>`;
  },
};
