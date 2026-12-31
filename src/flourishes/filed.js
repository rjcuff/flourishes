import { during, hit, hop, spring } from '../engine/motion.js';
import { box, cut, line, move, solid, squash, tint } from '../engine/shapes.js';

const BACK = 'M9.5 19a7 7 0 0 1 7-7h7.8a7 7 0 0 1 5.1 2.2l3 3.2h15.1a7 7 0 0 1 7 7V46h-45z';

// The folder opens, two pages jump up one after the other, and it falls shut on them.
export const filed = {
  name: 'filed', color: '#4aa8ff', length: 1400, impact: 40,
  sounds: [[30, 'open', 0.6, 12], [230, 'tick', 0.4, 6], [625, 'close', 0.9, 22]],
  draw(time, id, fill) {
    const calm = 1 - during(time, 850, 1350, 'linear');
    const open = Math.max(0, spring(time, 1.9, 0.5)) * (1 - during(time, 490, 630, 'in'));
    const page = (late) => Math.max(0, spring(time - 70 - late, 2.2, 0.48)) * (1 - during(time, 410 + late / 2, 580 + late / 2, 'in'));
    const [first, second] = [page(0), page(80)];
    const gulp = 0.12 * hop(time, 625, 675, 790) - 0.05 * hop(time, 750, 840, 980);
    const front = `<g transform="translate(9 54) skewX(${(-15 * open).toFixed(2)}) scale(1 ${(1 - 0.32 * open).toFixed(3)}) translate(-9 -54)">`;
    const flap = box(9.5, 26.5, 45, 27.5, 7);
    const isOut = first > 0.01 || second > 0.01 ? 1 : 0;
    return `<g ${move({ ...squash(gulp), turn: 2.5 * hit(time - 630, 2.6, 0.24) * calm })}>${cut(`${id}-back`, solid(BACK), `${front}${solid(flap, { corner: 5 })}</g>`).replace('fill="currentColor" mask', `fill="${tint('#1f6fc9', fill)}" mask`)}
      <g opacity="${isOut}"><g ${move({ y: 7 - 16 * first, turn: -9 * first, from: [30, 46] })}>${solid(box(16, 14, 26, 30, 3.5), { color: '#ffc53d' })}</g>
      <g ${move({ y: 7 - 12 * second, turn: 6 * second, from: [34, 46] })}>${solid(box(21, 14, 26, 30, 3.5), { color: '#fff' })}${line('M27 21.5h14M27 27.5h9', { width: 3, color: '#a9c9ea' })}</g></g>${front}${solid(flap)}</g></g>`;
  },
};
