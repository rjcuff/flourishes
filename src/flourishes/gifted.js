import { during, hop, mix } from '../engine/motion.js';
import { box, cut, line, move, solid } from '../engine/shapes.js';

// The lid tips up for a look inside, and drops back on.
export const gifted = {
  name: 'gifted', color: '#ff5d7e', length: 1050, impact: 240, keeps: true,
  sounds: [[0, 'pick', 0.6, 10], [235, 'drop', 0.9, 24], [330, 'pop', 0.5, 10]],
  draw(time, id) {
    const up = during(time, 0, 130, 'out') * (1 - during(time, 150, 240, 'in'));
    const dip = hop(time, 238, 290, 450);
    const bow = 1 + 0.16 * hop(time, 245, 330, 540);
    return `<g ${move({ wide: 1 + 0.03 * dip, high: 1 - 0.05 * dip, from: [32, 55] })}>${cut(`${id}-box`, solid('M13 33.5h38V48a7 7 0 0 1-7 7H20a7 7 0 0 1-7-7z'), line('M32 30v28', { width: 4.5 }))}</g>
      <g ${move({ y: mix(0, -5.5, up) + 1.8 * dip, turn: 9 * up, from: [50, 26] })}>
        <g ${move({ wide: bow, from: [32, 19] })}>${line('M32 19c-3.5-8.5-12.5-10-12.5-4.5 0 3.5 5 4.5 12.5 4.5zM32 19c3.5-8.5 12.5-10 12.5-4.5 0 3.5-5 4.5-12.5 4.5z', { width: 4.5 })}</g>
        ${cut(`${id}-lid`, solid(box(9.5, 20, 45, 10.5, 4)), line('M32 18v15', { width: 4.5 }))}</g>`;
  },
};
