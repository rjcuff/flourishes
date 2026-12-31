import { during, hop, spring } from '../engine/motion.js';
import { move, solid, weigh } from '../engine/shapes.js';

const star = (x, y, reach) => {
  const near = reach * 0.13;
  return `M${x} ${y - reach}Q${x + near} ${y - near} ${x + reach} ${y} ${x + near} ${y + near} ${x} ${y + reach} ${x - near} ${y + near} ${x - reach} ${y} ${x - near} ${y - near} ${x} ${y - reach}z`;
};

// The big one turns into itself, and the small ones light up after it.
export const generated = {
  name: 'generated', color: '#ab7bff', length: 1300, impact: 110,
  sounds: [[0, 'tap', 0.4, 0], [105, 'like', 0.7, 18], [300, 'pop', 0.5, 10]],
  draw(time) {
    const small = during(time, 0, 110, 'out');
    const size = time < 110 ? 1 - 0.2 * small : 0.8 + 0.2 * spring(time - 110, 2, 0.34);
    const turn = time < 110 || time >= 1100 ? 0 : 90 * spring(time - 110, 1.7, 0.72);
    const wake = (start) => (time < 100 ? 1 - during(time, 0, 100, 'in') : spring(time - start, 2.2, 0.32));
    return `<g ${move(weigh(time, { hit: 110, size: 0.08, turn: 0 }))}><g ${move({ wide: size, turn, from: [27, 35] })}>${solid(star(27, 35, 19), { corner: 4 })}</g>
      <g ${move({ wide: Math.max(0, wake(260)), y: -4 * hop(time, 260, 340, 520), from: [49, 16] })}>${solid(star(49, 16, 8), { corner: 3 })}</g>
      <g ${move({ wide: Math.max(0, wake(350)), from: [50.5, 49.5] })}>${solid(star(50.5, 49.5, 5), { corner: 3 })}</g></g>`;
  },
};
