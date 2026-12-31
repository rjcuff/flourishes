import { during, hop, spring } from '../engine/motion.js';
import { box, cut, move, solid } from '../engine/shapes.js';

const BACK = 'M9.5 19a7 7 0 0 1 7-7h7.8a7 7 0 0 1 5.1 2.2l3 3.2h15.1a7 7 0 0 1 7 7V46h-45z';

// The folder opens, a page peeks out, and it falls shut.
export const filed = {
  name: 'filed', color: '#3fa2f7', length: 1150, impact: 40,
  sounds: [[30, 'open', 0.6, 12], [505, 'close', 0.8, 20]],
  draw(time, id) {
    const open = Math.max(0, spring(time, 2, 0.6) * (1 - during(time, 380, 510, 'in')));
    const page = during(time, 60, 260, 'out') * (1 - during(time, 340, 490, 'in'));
    const land = hop(time, 505, 555, 720);
    const front = `<g transform="translate(9 54) skewX(${(-13 * open).toFixed(2)}) scale(1 ${(1 - 0.3 * open - 0.07 * land).toFixed(3)}) translate(-9 -54)">`;
    const flap = box(9.5, 26.5, 45, 27.5, 7);
    return `<g ${move({ wide: 1 + 0.03 * land, from: [32, 54] })}>${cut(id, `<g>${solid(BACK)}</g>`, `<g ${move({ y: 10 - 14 * page })}>${solid(box(17.5, 11, 29, 30, 4))}</g>${front}${solid(flap, { corner: 5 })}</g>`)}
      <g opacity="${0.6 * during(page, 0, 0.3)}" ${move({ y: 10 - 14 * page })}>${solid(box(19.5, 13, 25, 26, 3.5))}</g>${front}${solid(flap)}</g></g>`;
  },
};
