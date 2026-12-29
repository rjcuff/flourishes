import { during, hop, mix } from '../engine/motion.js';
import { box, cut, line, move, solid } from '../engine/shapes.js';

const BIN = 'M15.5 26h33l-2.3 24.2a6 6 0 0 1-6 5.4H23.8a6 6 0 0 1-6-5.4z';

// The lid tips open, something falls in, and the lid closes on it.
export const deleted = {
  name: 'deleted', color: '#8b6cff', length: 1150, impact: 390,
  sounds: [[0, 'tap', 0.4, 10], [270, 'trash', 0.9, [8, 22, 8, 22, 8]], [385, 'close', 0.5, 28]],
  draw(time, id) {
    const open = during(time, 0, 130, 'out') * (1 - during(time, 290, 390, 'in'));
    const falling = time > 262 ? 0 : time; // once it is in, it waits above for the next time
    const fall = during(falling, 90, 290, 'in');
    const dip = hop(time, 270, 330, 470) + 0.8 * hop(time, 385, 420, 560);
    return `<g ${move({ x: mix(10, 0, during(falling, 60, 240)), y: mix(-6, 34, fall), turn: 40 * fall, from: [32, 5] })} opacity="${during(falling, 30, 110, 'out')}">${solid(box(27, 0, 10, 10, 3))}</g>
      <g ${move({ y: 1.6 * dip })}>${cut(id, solid(BIN), line('M26.5 34.5v12M37.5 34.5v12'))}</g>
      <g ${move({ y: 1.2 * dip - 3 * open, turn: -30 * open, from: [12, 18] })}>${line('M12 18h40M25 17v-2.5a4.5 4.5 0 0 1 4.5-4.5h5a4.5 4.5 0 0 1 4.5 4.5V17')}</g>`;
  },
};
