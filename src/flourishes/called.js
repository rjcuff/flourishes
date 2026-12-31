import { during, hit } from '../engine/motion.js';
import { line, move, solid, weigh } from '../engine/shapes.js';

// Lying flat, like on an old phone. It is turned when it is drawn.
const HANDSET = 'M8 36.5C8 26 19 20.5 32 20.5S56 26 56 36.5v2.2a4.6 4.6 0 0 1-5.7 4.5l-7-1.7A4.6 4.6 0 0 1 39.8 37v-4.2C35 31.2 29 31.2 24.2 32.8V37a4.6 4.6 0 0 1-3.5 4.5l-7 1.7A4.6 4.6 0 0 1 8 38.7z';

// It rings: the phone shakes, and two waves go out.
export const called = {
  name: 'called', color: '#33c25e', length: 1150, impact: 60,
  sounds: [[55, 'notify', 0.7, [20, 50, 20, 50, 20]], [330, 'notify', 0.5, 0]],
  draw(time) {
    const ring = hit(time, 6, 0.06) * (1 - during(time, 260, 760));
    const near = time < 60 ? 1 - during(time, 0, 60) : during(time, 80, 260, 'out');
    const far = time < 60 ? 1 - during(time, 0, 60) : during(time, 180, 380, 'out');
    return `<g ${move(weigh(time, { hit: 60, size: 0.06, turn: 0 }))}><g ${move({ turn: 13 * ring, from: [28, 36] })}><g ${move({ x: -1.5, y: 1.5, turn: -135 })}>${solid(HANDSET)}</g></g>
      ${line('M37.5 20a8.5 8.5 0 0 1 6.5 6.5', { draw: near })}${line('M39.5 10a18.5 18.5 0 0 1 14.5 14.5', { draw: far })}</g>`;
  },
};
