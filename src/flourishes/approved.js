import { during, hop, spring } from '../engine/motion.js';
import { box, line, move, solid } from '../engine/shapes.js';

const HAND = 'M23.5 30.5l7.5-17c4 0 7 2.7 7 6.8v7h10.7a5.2 5.2 0 0 1 5.1 6.2l-2.7 13.3a6 6 0 0 1-5.9 4.7H23.5z';

// The thumb goes down for a moment, and comes up like it means it.
export const approved = {
  name: 'approved', color: '#3f8cff', length: 950, impact: 110, keeps: true, toggles: true,
  sounds: [[0, 'tap', 0.4, 0], [105, 'pick', 0.9, 22], [240, 'tick', 0.4, 0]],
  draw(time, id, fill) {
    const down = during(time, 0, 105, 'out');
    const turn = time < 105 ? 9 * down : 9 - 9 * spring(time - 105, 2.6, 0.38);
    return `<g ${move({ turn, y: -2.5 * hop(time, 105, 190, 400), from: [14, 50] })}>${solid(box(8.5, 29, 9.5, 23.5, 4))}${line(HAND)}<g ${move({ wide: 0.4 + 0.6 * fill, from: [38, 38] })} opacity="${Math.min(1, 2 * fill)}">${solid(HAND, { corner: 5 })}</g></g>`;
  },
};
