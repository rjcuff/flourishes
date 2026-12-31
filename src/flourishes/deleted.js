import { during, hit, hop, mix, spring } from '../engine/motion.js';
import { cut, line, move, solid } from '../engine/shapes.js';

const BIN = 'M15.5 26h33l-2.3 24.2a6 6 0 0 1-6 5.4H23.8a6 6 0 0 1-6-5.4z';
const PAGE = [[24, -16], [40, -16], [40, -6], [40, 5], [24, 5], [24, -6]];
const BALL = [[27, -12], [37, -13], [40, -5], [36, 3], [28, 2], [24, -4]];

// The lid flies open, a page is made into a ball, and the bin swallows it.
export const deleted = {
  name: 'deleted', color: '#8b6cff', length: 1250, impact: 330,
  sounds: [[0, 'tap', 0.4, 10], [130, 'trash', 0.9, [8, 22, 8, 22, 8]], [325, 'drop', 0.6, 0], [500, 'close', 0.7, 28], [630, 'tap', 0.3, 0]],
  draw(time, id) {
    const shut = during(time, 390, 505, 'in');
    const open = spring(time, 3.2, 0.45) * (1 - shut) + 0.17 * hop(time, 505, 565, 635);
    const isThere = time > 60 && time < 345;
    const page = isThere ? time : 0; // once it is in, it waits above for the next time
    const ball = during(page, 120, 220);
    const points = PAGE.map(([x, y], i) => `${mix(x, BALL[i][0], ball).toFixed(2)} ${mix(y, BALL[i][1], ball).toFixed(2)}`).join('L');
    const fall = during(page, 200, 345, 'in');
    const size = during(time, 60, 140, 'out') * (1 - 0.16 * hop(time, 120, 190, 250));
    // Swallows: wide first, then a little too narrow.
    const gulp = 0.13 * hit(time - 325, 3.4, 0.32);
    const jolt = hop(time, 500, 535, 650);
    return `<g ${move({ x: 3 * (1 - fall), y: 44 * fall - 4 * hop(time, 150, 205, 260), turn: 8 - 30 * ball - 80 * fall, wide: isThere ? size : 0, from: [32, -5] })}>${solid(`M${points}z`, { corner: 5, color: '#ffb224' })}</g>
      <g ${move({ wide: 1 + gulp + 0.05 * jolt, high: 1 - 0.8 * gulp - 0.07 * jolt, from: [32, 56] })}>${cut(id, solid(BIN), line('M26.5 34.5v12M37.5 34.5v12'))}</g>
      <g ${move({ y: 2.6 * jolt - 3 * open - 3 * gulp, turn: -74 * open, from: [12, 18] })}>${line('M12 18h40M25 17v-2.5a4.5 4.5 0 0 1 4.5-4.5h5a4.5 4.5 0 0 1 4.5 4.5V17')}</g>`;
  },
};
