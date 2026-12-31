import { during, hop } from '../engine/motion.js';
import { line, move, solid } from '../engine/shapes.js';

const head = (x, y) => `<g ${move({ turn: -18, from: [x, y] })}>${solid(`M${x - 8} ${y}a8 6.5 0 1 1 16 0a8 6.5 0 1 1-16 0z`)}</g>`;

// Two notes dance: left, right, and back on their feet.
export const tuned = {
  name: 'tuned', color: '#ff5fa2', length: 1050, impact: 40,
  sounds: [[30, 'pick', 0.7, 14], [255, 'pop', 0.6, 12], [480, 'pop', 0.4, 8]],
  draw(time) {
    const left = hop(time, 20, 130, 260);
    const right = hop(time, 250, 360, 490);
    const again = hop(time, 480, 580, 700);
    const land = hop(time, 255, 290, 400) + hop(time, 485, 520, 620) + 0.6 * hop(time, 695, 730, 900);
    return `<g ${move({ x: -2 * left + 2 * right, y: -6 * left - 6 * right - 2.5 * again, turn: -12 * left + 12 * right - 4 * again, wide: 1 + 0.05 * land, high: 1 - 0.09 * land, from: [32, 53] })}>
      ${line('M25.5 45V17.5l26-6V39.5', { width: 5 })}${solid('M25.5 17.5l26-6v7.5l-26 6z', { corner: 5 })}${head(19.5, 46)}${head(45.5, 40.5)}</g>`;
  },
};
