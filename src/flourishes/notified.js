import { during, hit, hop, mix } from '../engine/motion.js';
import { circle, cut, line, move, solid } from '../engine/shapes.js';

const BELL = 'M32 11c-8.5 0-14.5 6-14.5 14.5 0 8-1.8 11.3-4.7 14.9-1.9 2.4-.4 5.6 2.6 5.6h33.2c3 0 4.5-3.2 2.6-5.6-2.9-3.6-4.7-6.9-4.7-14.9C46.5 17 40.5 11 32 11z';

// The bell swings so hard that it throws its dot in the air, and catches it again.
export const notified = {
  name: 'notified', color: '#ff8b2b', length: 1500, impact: 60, keeps: true,
  sounds: [[50, 'notify', 0.9, [18, 90, 18]], [560, 'pop', 0.7, 12]],
  draw(time, id) {
    const calm = 1 - during(time, 700, 1250, 'linear');
    const swing = (24 * hit(time, 2.1, 0.13) + 7 * hit(time - 560, 3, 0.2)) * calm;
    const late = 24 * hit(time - 70, 2.1, 0.13) * calm;
    // Up, down on the shoulder of the bell, and one small hop.
    const up = time < 560 ? hop(time, 90, 320, 560) : 0.24 * hop(time, 560, 650, 745);
    const land = hop(time, 555, 590, 700);
    const speed = time > 90 && time < 560 ? Math.abs(time - 320) / 240 : 0;
    const dot = move({ x: 5 * Math.sin(Math.PI * during(time, 90, 560, 'linear')), y: -19 * up, wide: 1 + 0.28 * land - 0.14 * speed, high: 1 - 0.26 * land + 0.2 * speed, from: [46, 21] });
    return `<g ${move({ turn: 0.7 * late, x: -0.36 * late, from: [32, 10] })}>${line('M27 53c2.5 3 7.5 3 10 0')}</g>
      ${cut(id, `<g ${move({ turn: swing, high: 1 - 0.07 * land, from: [32, mix(10, 46, land)] })}>${solid(BELL)}</g>`, `<g ${dot}>${solid(circle(46, 16, 11.5))}</g>`)}
      <g ${dot}>${solid(circle(46, 16, 7.5))}</g>`;
  },
};
