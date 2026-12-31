import { during, hop } from '../engine/motion.js';
import { line, move, solid, squash } from '../engine/shapes.js';

const HEART = 'M32 54C20 46 9.5 37 9.5 25.5 9.5 18 15.2 12.5 22 12.5c4.2 0 7.8 2.2 10 5.8 2.2-3.6 5.8-5.8 10-5.8 6.8 0 12.5 5.5 12.5 13C54.5 37 44 46 32 54z';

// It beats twice, soft and round, and a small yellow one jumps out from behind.
export const liked = {
  name: 'liked', color: '#ff4d6d', length: 1250, impact: 60, keeps: true, toggles: true,
  sounds: [[50, 'like', 0.9, [10, 60, 20]], [335, 'pop', 0.4, 8]],
  draw(time, id, fill) {
    const beat = 0.15 * hop(time, 0, 70, 130) - 0.12 * hop(time, 90, 190, 330) + 0.09 * hop(time, 300, 350, 430) - 0.07 * hop(time, 390, 480, 620) + 0.04 * hop(time, 590, 660, 800);
    const isOut = time > 250 && time < 950;
    const rise = isOut ? during(time, 250, 500, 'out') : 0;
    const drop = isOut ? during(time, 500, 950, 'in') : 0;
    const small = { x: 21 * rise + 6 * drop, y: -23 * rise + 30 * drop, turn: 28 * rise + 40 * drop, wide: 0.12 + 0.2 * rise, from: [32, 33] };
    return `<g opacity="${isOut ? (1 - during(time, 760, 940, 'linear')).toFixed(2) : 0}"><g ${move(small)}>${solid(HEART, { corner: 4, color: '#ffc53d' })}</g></g>
      <g ${move({ ...squash(beat), turn: -7 * hop(time, 90, 200, 420) })}>${line(HEART)}<g ${move({ wide: 0.4 + 0.6 * fill, from: [32, 35] })} opacity="${fill}">${solid(HEART, { corner: 5 })}</g>
        <g opacity="${(0.75 * during(fill, 0.6, 1)).toFixed(2)}">${line('M17.5 26c0-3.2 1.8-5.3 4.5-5.7', { width: 3.6, color: '#fff' })}</g></g>`;
  },
};
