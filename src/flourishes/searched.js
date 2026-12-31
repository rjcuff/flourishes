import { during, hop } from '../engine/motion.js';
import { circle, line, move, solid, weigh } from '../engine/shapes.js';

// Leans in, looks once around, and finds something.
export const searched = {
  name: 'searched', color: '#6c8cff', length: 1050, impact: 90,
  sounds: [[85, 'open', 0.8, 14], [520, 'pop', 0.7, 12]],
  draw(time) {
    const round = during(time, 0, 520) * 2 * Math.PI;
    const near = hop(time, 0, 240, 620);
    const found = during(time, 500, 600, 'out') * (1 - during(time, 820, 960));
    const place = { x: 8 * Math.sin(round), y: 7 * (Math.cos(round) - 1), wide: 1 + 0.12 * near + 0.1 * hop(time, 510, 580, 760), from: [28, 28] };
    return `<g ${move(weigh(time, { hit: 90, size: 0.06, turn: 0 }))}><g ${move(place)}>${line(circle(28, 28, 16.5), { width: 5.5 })}${line('M40.5 40.5 52.5 52.5', { width: 7 })}
      <g ${move({ wide: 0.3 + 0.7 * found, from: [28, 28] })} opacity="${found}">${solid(circle(28, 28, 6))}</g></g></g>`;
  },
};
