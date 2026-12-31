import { during, hop } from '../engine/motion.js';
import { box, circle, cut, line, move, solid, squash } from '../engine/shapes.js';

const STEPS = [90, 230, 370];

// The page comes out in three short pushes, and the next sheet drops in at the top.
export const printed = {
  name: 'printed', color: '#5a7dff', length: 1250, impact: 95,
  sounds: [[90, 'notch', 0.7, 12], [230, 'notch', 0.55, 10], [370, 'notch', 0.7, 14]],
  draw(time, id) {
    const pushed = STEPS.reduce((sum, at) => sum + during(time, at, at + 95, 'out') / 3, 0);
    const isOut = time > 60;
    const off = isOut ? -18 * (1 - pushed) : 18 * 0;
    const leave = during(time, 0, 60, 'in');
    const kick = STEPS.reduce((sum, at) => sum + hop(time, at, at + 35, at + 120), 0);
    const top = 15 * during(time, 90, 465, 'linear');
    const isNew = time > 620;
    const fresh = during(time, 640, 850, 'out');
    const page = `<g ${move({ y: off })}>${solid(box(18.5, 37, 27, 19.5, 4))}</g>`;
    const words = `<g ${move({ y: off })}>${line('M25.5 46h13', { width: 3.6 })}</g>`;
    return `<g ${move({ ...squash(0.05 * kick + 0.04 * hop(time, 0, 60, 95), [32, 47]) })}><g opacity="${isNew ? fresh.toFixed(2) : 1}">${cut(`${id}-top`, `<g ${move({ y: isNew ? -10 * (1 - fresh) : top })}>${solid(box(18.5, 8, 27, 20, 4))}</g>`, solid('M-32 21h128v80H-32z'))}</g>
      ${cut(id, solid(box(8, 24.5, 48, 22.5, 7)), `${solid(box(15, 34.5, 34, 30, 5))}${solid(circle(47.5, 30.5, 0.1))}`)}
      <g opacity="${isOut ? 1 : (1 - leave).toFixed(2)}" ${move({ y: isOut ? 0 : 5 * leave })}>${cut(`${id}-page`, page, `${words}${solid('M-32-32h128v70H-32z')}`)}</g></g>`;
  },
};
