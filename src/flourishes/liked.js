import { during, hop } from '../engine/motion.js';
import { line, move, solid, weigh } from '../engine/shapes.js';

const HEART = 'M32 53C20 45 10 36.5 10 25.5 10 18.3 15.4 13 22 13c4.2 0 7.8 2.2 10 5.8C34.2 15.2 37.8 13 42 13c6.6 0 12 5.3 12 12.5C54 36.5 44 45 32 53z';

// The heart breathes in, beats up off the floor, and its echo goes out.
export const liked = {
  name: 'liked', color: '#ff4d6d', length: 1250, impact: 80, keeps: true, toggles: true,
  sounds: [[0, 'tap', 0.35, 8], [72, 'like', 0.9, [10, 60, 20]]],
  draw(time, id, fill) {
    const lift = -4.5 * hop(time, 80, 190, 410);
    const echo = during(time, 90, 560, 'out');
    return `<g opacity="${time > 90 ? 0.38 * (1 - echo) : 0}" ${move({ wide: 0.95 + 0.44 * echo })}>${solid(HEART)}</g>
      <g ${move({ ...weigh(time, { hit: 80, size: 0.14, turn: 5, from: [32, 53] }), y: lift })}>${line(HEART)}<g ${move({ wide: 0.52 + 0.5 * fill })} opacity="${fill}">${solid(HEART)}</g></g>`;
  },
};
