import { during, hit, hop } from '../engine/motion.js';
import { circle, cut, line, move, solid } from '../engine/shapes.js';

const BELL = 'M32 11c-8.5 0-14.5 6-14.5 14.5 0 8-1.8 11.3-4.7 14.9-1.9 2.4-.4 5.6 2.6 5.6h33.2c3 0 4.5-3.2 2.6-5.6-2.9-3.6-4.7-6.9-4.7-14.9C46.5 17 40.5 11 32 11z';

// The bell swings, its clapper follows late, and the dot answers.
export const notified = {
  name: 'notified', color: '#ff8b2b', length: 1400, impact: 60, keeps: true,
  sounds: [[50, 'notify', 0.9, [18, 90, 18]], [330, 'pop', 0.7, 10]],
  draw(time, id) {
    const calm = 1 - during(time, 600, 1000, 'linear');
    const swing = hit(time, 2.6, 0.2) * calm;
    const late = hit(time - 60, 2.6, 0.2) * calm;
    const dot = `<g ${move({ wide: 1 + 0.3 * hop(time, 325, 380, 560), from: [46, 16] })}>`;
    return `<g ${move({ turn: 6 * late, x: -3 * late, from: [32, 10] })}>${line('M27 53c2.5 3 7.5 3 10 0')}</g>
      ${cut(id, `<g ${move({ turn: 11 * swing, from: [32, 10] })}>${solid(BELL)}</g>`, `${dot}${solid(circle(46, 16, 11.5))}</g>`)}
      ${dot}${solid(circle(46, 16, 7.5))}</g>`;
  },
};
