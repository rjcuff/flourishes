import { during, hop } from '../engine/motion.js';
import { box, circle, cut, line, move, solid } from '../engine/shapes.js';

// Rubs the line out from the end to the start, and leaves a few crumbs.
export const erased = {
  name: 'erased', color: '#f2708a', length: 1200, impact: 80,
  sounds: [[0, 'tap', 0.4, 8], [80, 'tick', 0.7, 12], [240, 'tick', 0.5, 8], [390, 'tick', 0.6, 8]],
  draw(time, id) {
    const down = during(time, 0, 90, 'out') * (1 - during(time, 520, 760));
    const along = during(time, 80, 500) * (1 - during(time, 560, 900));
    const rub = Math.sin(((time - 80) / 420) * 5 * Math.PI) * hop(time, 80, 250, 500);
    const left = time < 560 ? 1 - during(time, 90, 490) : during(time, 780, 1080, 'out');
    const crumbs = [[45, 0], [33, 120], [21, 230]].map(([x, late]) => {
      const age = during(time, 190 + late, 560 + late, 'linear');
      return `<g opacity="${(age > 0 ? 1 - age ** 2 : 0).toFixed(2)}">${solid(circle(age < 1 ? x + 5 * age : x, 50 - 26 * age * (1 - age) + (age < 1 ? 4 * age : 0), 1.9))}</g>`;
    }).join('');
    return `${line('M11 54h42', { draw: left })}${crumbs}
      <g ${move({ x: 9 - 25 * along + 2.5 * rub, y: 3 * down, turn: -42 + 7 * rub - 5 * down, from: [29, 28] })}>${cut(id, solid(box(9.5, 17.5, 39, 21, 6)), line('M23 12v32', { width: 4 }))}</g>`;
  },
};
