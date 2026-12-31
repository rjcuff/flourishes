import { during, hit, hop } from '../engine/motion.js';
import { circle, cut, line, move, solid, squash } from '../engine/shapes.js';

const BELL = 'M32 11c-8.5 0-14.5 6-14.5 14.5 0 8-1.8 11.3-4.7 14.9-1.9 2.4-.4 5.6 2.6 5.6h33.2c3 0 4.5-3.2 2.6-5.6-2.9-3.6-4.7-6.9-4.7-14.9C46.5 17 40.5 11 32 11z';

// Pulls back, swings out by itself, the clapper follows late, and the dot answers.
export const notified = {
  name: 'notified', color: '#ff8b2b', length: 1400, impact: 60, keeps: true,
  sounds: [[50, 'notify', 0.9, [18, 90, 18]], [320, 'pop', 0.72, 10]],
  draw(time, id) {
    const pull = -0.35 * during(time, 0, 60, 'out') * (1 - during(time, 60, 130, 'out'));
    const swing = pull + hit(time - 60, 2.5, 0.22);
    const late = hit(time - 120, 2.5, 0.22);
    const lift = -2.8 * hop(time, 45, 135, 320);
    const pop = hit(time - 325, 3.8, 0.32);
    const dot = move({ wide: 1 + 0.34 * pop, y: -2.2 * pop, from: [46, 16] });
    return `<g ${move({ turn: 10 * late, x: -4.2 * late, y: 0.6 * lift, from: [32, 10] })}>${line('M27 53c2.5 3 7.5 3 10 0')}</g>
      ${cut(id, `<g ${move({ ...squash(0.08 * hit(time - 60, 3.2, 0.35), [32, 11]), turn: 16 * swing, y: lift })}>${solid(BELL)}</g>`, `<g ${dot}>${solid(circle(46, 16, 11.5))}</g>`)}<g ${dot}>${solid(circle(46, 16, 7.5))}</g>`;
  },
};
