import { during, spring } from '../engine/motion.js';
import { line, move, solid, weigh } from '../engine/shapes.js';

const STAR = 'M32 11.5l6.3 12.9 14.2 2-10.3 10 2.5 14.1L32 43.8l-12.7 6.7 2.5-14.1-10.3-10 14.2-2z';

// Winds up a little, turns one point further, and lights up from the middle.
export const starred = {
  name: 'starred', color: '#ffc53d', length: 1250, impact: 110, keeps: true, toggles: true,
  sounds: [[0, 'tap', 0.4, 10], [105, 'pick', 0.9, 20]],
  draw(time, id, fill) {
    const wind = during(time, 0, 110, 'out');
    const go = time < 110 ? 0 : spring(time - 110, 1.9, 0.42);
    // A star looks the same after a fifth of a turn, so it can stay there.
    const turn = go > 0 ? -18 + 90 * go : -18 * wind;
    const size = time < 110 ? 1 - 0.09 * wind : 0.91 + 0.09 * spring(time - 110, 2.3, 0.32);
    return `<g ${move(weigh(time, { hit: 110, size: 0.1, turn: 0 }))}><g ${move({ turn: time >= 1200 ? 0 : turn, wide: size, from: [32, 33] })}>${line(STAR)}<g ${move({ wide: 0.4 + 0.6 * fill, from: [32, 33] })} opacity="${fill}">${solid(STAR, { corner: 5 })}</g></g></g>`;
  },
};
