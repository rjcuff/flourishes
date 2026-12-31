import { during, hit, hop } from '../engine/motion.js';
import { circle, cut, line, move, solid } from '../engine/shapes.js';

const BELL = 'M32 11c-8.5 0-14.5 6-14.5 14.5 0 8-1.8 11.3-4.7 14.9-1.9 2.4-.4 5.6 2.6 5.6h33.2c3 0 4.5-3.2 2.6-5.6-2.9-3.6-4.7-6.9-4.7-14.9C46.5 17 40.5 11 32 11z';

// The bell swings, its clapper follows late, and the dot takes a small hop.
export const notified = {
  name: 'notified', color: '#ff8b2b', length: 1300, impact: 60, keeps: true,
  sounds: [[50, 'notify', 0.9, [18, 90, 18]]],
  draw(time, id) {
    const calm = 1 - during(time, 550, 1200, 'linear');
    const swing = 17 * hit(time, 1.9, 0.17) * calm;
    const late = 21 * hit(time - 80, 1.9, 0.17) * calm;
    const dot = move({ y: -7 * hop(time, 60, 200, 350), wide: 1 + 0.16 * hop(time, 345, 385, 520), from: [46, 16] });
    return `<g ${move({ turn: late, from: [32, 8] })}>${line('M27 53c2.5 3 7.5 3 10 0')}</g>
      <g ${move({ turn: swing, from: [32, 8] })}>${cut(id, solid(BELL), `<g ${dot}>${solid(circle(46, 16, 11.5))}</g>`)}<g ${dot}>${solid(circle(46, 16, 7.5))}</g></g>`;
  },
};
