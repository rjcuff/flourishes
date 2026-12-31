import { during, hit, hop, spring } from '../engine/motion.js';
import { box, cut, line, move, solid, squash } from '../engine/shapes.js';

const STAR = 'M0-9l2.7 5.6 6.1.8-4.5 4.2 1.1 6.1L0 4.8l-5.4 2.9 1.1-6.1-4.5-4.2 6.1-.8z';
const BOX = 'M13 33h38v15a7 7 0 0 1-7 7H20a7 7 0 0 1-7-7z';
const BOW = 'M32 20c-3.5-8.5-13-10.5-13-4.8 0 3.8 5.2 4.8 13 4.8zM32 20c3.5-8.5 13-10.5 13-4.8 0 3.8-5.2 4.8-13 4.8z';

// The box shakes, the lid flies up, and a star jumps out of it.
export const gifted = {
  name: 'gifted', color: '#ff5d7e', length: 1500, impact: 60, keeps: true,
  sounds: [[50, 'pick', 0.6, 10], [165, 'pop', 0.8, 16], [655, 'drop', 0.8, 24]],
  draw(time, id) {
    const calm = 1 - during(time, 1000, 1450, 'linear');
    const gulp = 0.12 * hop(time, 0, 110, 190) - 0.08 * hop(time, 160, 250, 400) + 0.13 * hop(time, 650, 700, 810) - 0.05 * hop(time, 780, 860, 1000);
    const up = during(time, 150, 330, 'out') * (1 - during(time, 470, 660, 'in'));
    const isOut = time > 150 && time < 660;
    const rise = isOut ? during(time, 160, 380, 'out') * (1 - during(time, 430, 650, 'in')) : 0;
    const hop2 = 2.5 * hit(time - 660, 3, 0.25) * calm;
    return `<g opacity="${isOut ? 1 : 0}"><g ${move({ x: 32 - 7 * rise, y: 38 - 20 * rise, turn: isOut ? -140 + 140 * during(time, 160, 400, 'out') + 60 * during(time, 430, 650, 'in') : 0, wide: 0.5 + 0.55 * rise, from: [0, 0] })}>${solid(STAR, { corner: 3 })}</g></g>
      <g ${move(squash(gulp))}>${cut(`${id}-box`, solid(BOX), line('M32 30v28', { width: 4.5 }))}
      <g ${move({ y: -13 * up, x: 14 * up, turn: 32 * up + hop2, from: [40, 28] })}>
        <g ${move({ wide: 1 + 0.2 * hop(time, 660, 720, 880), high: 1 - 0.2 * hop(time, 660, 720, 880) + 0.15 * Math.max(0, spring(time - 160, 2, 0.4)) * (1 - during(time, 400, 600)), from: [32, 20] })}>${line(BOW, { width: 4.5 })}</g>
        ${cut(`${id}-lid`, solid(box(9.5, 20, 45, 10.5, 4)), line('M32 18v15', { width: 4.5 }))}</g></g>`;
  },
};
