import { during, hit, hop } from '../engine/motion.js';
import { box, circle, cut, line, move, solid } from '../engine/shapes.js';

// The robot tilts its head, blinks twice, and its antenna wobbles after it.
export const automated = {
  name: 'automated', color: '#7d8bff', length: 1300, impact: 50,
  sounds: [[45, 'notch', 0.7, 14], [330, 'tick', 0.45, 6], [480, 'tick', 0.45, 6]],
  draw(time, id) {
    const calm = 1 - during(time, 750, 1250, 'linear');
    const tilt = during(time, 0, 170, 'out') * (1 - during(time, 640, 900));
    const late = hit(time - 40, 2.4, 0.16) * calm;
    const blink = hop(time, 300, 350, 430) + hop(time, 450, 500, 590);
    const eye = (x) => `<g ${move({ high: 1 - 0.85 * blink, from: [x, 36.5] })}>${solid(box(x - 3.6, 31, 7.2, 11, 3.5))}</g>`;
    return `<g ${move({ turn: 11 * tilt, y: 1 * tilt, from: [32, 54] })}><g ${move({ turn: 24 * late, from: [32, 21] })}>${line('M32 21v-7', { width: 4.5 })}${solid(circle(32, 11, 4.6))}</g>
      ${line('M6.5 33v8M57.5 33v8', { width: 4.5 })}${cut(id, solid(box(11, 19.5, 42, 34, 11)), eye(23.5) + eye(40.5))}</g>`;
  },
};
