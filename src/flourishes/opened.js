import { during, hit } from '../engine/motion.js';
import { line, move, weigh } from '../engine/shapes.js';

// Two lines meet in the middle and cross. The short one grows on the way.
export const opened = {
  name: 'opened', color: '#7c8cff', length: 1000, impact: 30, keeps: true, toggles: true,
  sounds: [[0, 'tap', 0.4, 0], [35, 'open', 0.7, 12]],
  draw(time, id, fill) {
    const meet = 9 * during(fill, 0, 0.7);
    const turn = 45 * during(fill, 0.25, 1) + 20 * fill * hit(time - 120, 2.6, 0.26) * (1 - during(time, 600, 950));
    return `<g ${move(weigh(time, { hit: 60, size: 0.08, turn: 0, from: [32, 44] }))}><g ${move({ y: meet, turn, from: [32, 23] })}>${line('M14 23h36')}</g>
      <g ${move({ y: -meet, turn: -turn, from: [32, 41] })}>${line(`M14 41h${(22 + 14 * during(fill, 0.2, 1)).toFixed(1)}`)}</g></g>`;
  },
};
