import { during, mix, spring } from '../engine/motion.js';
import { cut, line, move, solid } from '../engine/shapes.js';

const CLOUD = 'M20 49.5C13 49.5 7.5 44 7.5 37.3c0-5.9 4.1-10.7 9.6-12C18.9 18 25 12.8 32.5 12.8c8.2 0 14.9 5.9 16.2 13.7 4.7 1.3 8 5.5 8 10.7 0 6.9-5.3 12.3-12 12.3z';

// The arrow leaves through the top, and the next one comes up from below.
export const uploaded = {
  name: 'uploaded', color: '#2fa8f5', length: 1100, impact: 150,
  sounds: [[145, 'open', 0.9, 16], [360, 'tick', 0.8, 10]],
  draw(time, id) {
    const duck = during(time, 0, 90, 'out') - during(time, 90, 140, 'in');
    const arrow = time < 260 ? 2.5 * duck - 38 * during(time, 95, 255, 'in') : mix(28, 0, spring(time - 270, 2.4, 0.75));
    const lift = during(time, 130, 200, 'out') * (1 - during(time, 200, 460));
    return `<g ${move({ y: 1.5 * duck - 6 * lift, wide: 1 - 0.04 * lift, high: 1 + 0.06 * lift, from: [32, 50] })}>${cut(id, solid(CLOUD), `<g transform="translate(0 ${arrow.toFixed(2)})">${line('M32 42V27M25 33.5l7-7 7 7')}</g>`)}</g>`;
  },
};
