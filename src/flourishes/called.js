import { during, hit } from '../engine/motion.js';
import { line, move } from '../engine/shapes.js';

// It rings: the phone shakes, and two waves go out.
export const called = {
  name: 'called', color: '#33c25e', length: 1150, impact: 60,
  sounds: [[55, 'notify', 0.7, [20, 50, 20, 50, 20]], [230, 'notify', 0.5, 0]],
  draw(time) {
    const ring = hit(time, 7, 0.07) * (1 - during(time, 260, 620));
    const near = time < 60 ? 1 - during(time, 0, 60) : during(time, 80, 260, 'out');
    const far = time < 60 ? 1 - during(time, 0, 60) : during(time, 180, 380, 'out');
    return `<g ${move({ turn: 8 * ring, from: [30, 34] })}>${line('M17 22c1 14.5 10.5 24 25 25', { width: 8 })}${line('M15 22.5l6.5-7M41.5 49l7-6.5', { width: 11 })}</g>
      ${line('M37 21.5a9 9 0 0 1 5.5 5.5', { draw: near })}${line('M39.5 11.5a19 19 0 0 1 13 13', { draw: far })}`;
  },
};
