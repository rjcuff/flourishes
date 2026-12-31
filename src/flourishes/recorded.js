import { during, hop, mix, spring } from '../engine/motion.js';
import { box, circle, line, move, solid, weigh } from '../engine/shapes.js';

// The dot presses in, and comes back as the square that stops it.
export const recorded = {
  name: 'recorded', color: '#ff453a', length: 1050, impact: 90, keeps: true, toggles: true,
  sounds: [[0, 'tap', 0.4, 0], [85, 'on', 0.8, 22]],
  draw(time, id, fill) {
    const size = time < 90 ? 1 - 0.3 * during(time, 0, 90, 'out') : 0.7 + 0.3 * spring(time - 90, 2.4, 0.32);
    const half = mix(13.5, 9.5, fill);
    const dot = box(32 - half, 32 - half, 2 * half, 2 * half, mix(13.4, 3.5, fill));
    return `<g ${move(weigh(time, { hit: 90, size: 0.1, turn: 0 }))}><g ${move({ wide: 1 + 0.09 * hop(time, 90, 200, 480) })}>${line(circle(32, 32, 21.5))}</g><g ${move({ wide: size })}>${solid(dot)}</g></g>`;
  },
};
