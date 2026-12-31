import { during, hop, spring } from '../engine/motion.js';
import { box, cut, line, move, solid } from '../engine/shapes.js';

const STAR = 'M0-9l2.7 5.6 6.1.8-4.5 4.2 1.1 6.1L0 4.8l-5.4 2.9 1.1-6.1-4.5-4.2 6.1-.8z';

// The lid pops up, a star looks out, and the lid lands on the box again.
export const gifted = {
  name: 'gifted', color: '#ff5d7e', length: 1050, impact: 30, keeps: true,
  sounds: [[0, 'pick', 0.6, 10], [385, 'drop', 0.9, 24]],
  draw(time, id) {
    const up = spring(time, 1.9, 0.6) * (1 - during(time, 250, 395, 'in'));
    const land = hop(time, 388, 440, 670);
    const peek = Math.max(0, up);
    return `<clipPath id="${id}-out"><path d="M-9-20H73V34H-9z"/></clipPath><g clip-path="url(#${id}-out)"><g ${move({ x: 20, y: 38 - 11 * peek, turn: -16 * peek, wide: 0.72 * Math.min(1, 3 * peek), from: [0, 0] })}>${solid(STAR, { corner: 3, color: '#ffc53d' })}</g></g>
      <g ${move({ wide: 1 - 0.03 * up + 0.05 * land, high: 1 + 0.03 * up - 0.08 * land, from: [32, 55] })}>${cut(`${id}-box`, solid('M13 33.5h38V48a7 7 0 0 1-7 7H20a7 7 0 0 1-7-7z'), line('M32 30v28', { width: 4.5 }))}
      <g ${move({ y: -10 * up, turn: 13 * up, from: [42, 26] })}>
        <g ${move({ wide: 1 + 0.12 * land, high: 1 + 0.1 * up, from: [32, 19] })}>${line('M32 19c-3.5-8.5-12.5-10-12.5-4.5 0 3.5 5 4.5 12.5 4.5zM32 19c3.5-8.5 12.5-10 12.5-4.5 0 3.5-5 4.5-12.5 4.5z', { width: 4.5 })}</g>
        ${cut(`${id}-lid`, solid(box(9.5, 20, 45, 10.5, 4)), line('M32 18v15', { width: 4.5 }))}</g></g>`;
  },
};
