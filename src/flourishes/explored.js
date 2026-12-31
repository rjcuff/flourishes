import { during, hit, spring } from '../engine/motion.js';
import { circle, cut, move, solid, weigh } from '../engine/shapes.js';

// The needle spins, swings past north, and finds it.
export const explored = {
  name: 'explored', color: '#ff7a59', length: 1500, impact: 40,
  sounds: [[30, 'wind', 0.7, 14], [330, 'tick', 0.6, 10], [640, 'tick', 0.35, 6]],
  draw(time, id) {
    const turn = time >= 1450 ? 0 : 360 * spring(time, 1.05, 0.38);
    const late = hit(time - 60, 1.6, 0.25) * (1 - during(time, 700, 1300, 'linear'));
    const needle = move({ turn: 42 + turn });
    return `<g ${move(weigh(time, { hit: 60, size: 0.08, turn: 0 }))}><g ${move({ turn: 7 * late })}>${cut(id, solid(circle(32, 32, 23)), `<g ${needle}>${solid('M32 17.5 37.5 32 32 46.5 26.5 32z', { corner: 3 })}</g>`)}
      <g ${needle}><g opacity=".55">${solid('M29.5 34h5L32 41.5z', { corner: 2 })}</g></g></g></g>`;
  },
};
