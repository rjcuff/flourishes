import { during, hop } from '../engine/motion.js';
import { box, cut, line, move, solid } from '../engine/shapes.js';

const PAGE = box(18.5, 8, 27, 34, 4.5);
const STRIPS = [22, 28.7, 35.3, 42];

// The page is pulled in and comes out in strips. They drop, and the next page is ready.
export const shredded = {
  name: 'shredded', color: '#f0584a', length: 1350, impact: 60,
  sounds: [[0, 'tap', 0.4, 8], [55, 'trash', 0.9, [6, 20, 6, 20, 6, 60, 24]]],
  draw(time, id) {
    const pulled = during(time, 40, 620, 'linear');
    const next = during(time, 860, 1120, 'out');
    const page = time < 780 ? 26 * pulled : -14 * (1 - next);
    const seen = time < 780 ? 1 : during(time, 860, 960, 'linear');
    const hum = 0.7 * Math.sin(time / 11) * hop(time, 40, 130, 640);
    const strips = STRIPS.map((x, i) => {
      const drop = during(time, 640 + 30 * i, 900 + 30 * i, 'in');
      const isNew = time > 960;
      const long = isNew ? 5 * during(time, 960 + 25 * i, 1200 + 25 * i, 'out') : 5 + 7 * during(time, 60 + 30 * i, 600, 'out');
      const sway = isNew ? 0 : 1.6 * Math.sin(time / 60 + i * 1.7) * hop(time, 80, 400, 760);
      return `<g opacity="${(isNew ? Math.min(1, long / 2) : 1 - drop).toFixed(2)}" ${move({ y: isNew ? 0 : 9 * drop })}>${line(`M${x} 49.5q${sway.toFixed(2)} ${(long / 2).toFixed(2)} 0 ${long.toFixed(2)}`, { width: 4 })}</g>`;
    }).join('');
    return `<g ${move({ x: hum })}><g opacity="${seen.toFixed(2)}">${cut(id, `<g ${move({ y: page })}>${solid(PAGE)}</g>`, `<g ${move({ y: page })}>${line('M25.5 17h13', { width: 3.8 })}</g>${solid('M-32 27.5h128v80H-32z')}`)}</g>
      ${solid(box(8, 31, 48, 13, 5.5))}${strips}</g>`;
  },
};
