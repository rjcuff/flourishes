import { during, hop, spring } from '../engine/motion.js';
import { box, cut, line, move, solid } from '../engine/shapes.js';

const BIN = 'M15.5 26h33l-2.3 24.2a6 6 0 0 1-6 5.4H23.8a6 6 0 0 1-6-5.4z';

// The lid opens, something small drops in, and the lid closes.
export const deleted = {
  name: 'deleted', color: '#8b6cff', length: 1050, impact: 30,
  sounds: [[0, 'tap', 0.4, 10], [395, 'close', 0.9, 28]],
  draw(time, id) {
    const open = spring(time, 1.9, 0.6) * (1 - during(time, 260, 405, 'in'));
    const falling = time > 330 ? 0 : time; // once it is in, it waits above for the next time
    const fall = during(falling, 120, 325, 'in');
    const land = hop(time, 398, 450, 680);
    return `<g ${move({ x: 6 - 3 * fall, y: -5 + 42 * fall, turn: 70 * fall, wide: during(falling, 60, 150, 'out'), from: [32, 5] })}>${solid(box(27.5, 0.5, 9, 9, 3), { color: '#ffb224' })}</g>
      <g ${move({ wide: 1 - 0.03 * open + 0.05 * land, high: 1 + 0.04 * open - 0.07 * land, from: [32, 56] })}>${cut(id, solid(BIN), line('M26.5 34.5v12M37.5 34.5v12'))}
      <g ${move({ y: -2.5 * open, turn: -26 * open, from: [12, 18] })}>${line('M12 18h40M25 17v-2.5a4.5 4.5 0 0 1 4.5-4.5h5a4.5 4.5 0 0 1 4.5 4.5V17')}</g></g>`;
  },
};
