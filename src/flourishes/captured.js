import { during, hop } from '../engine/motion.js';
import { box, circle, cut, move, solid } from '../engine/shapes.js';

// The button goes down, the lens shuts and opens.
export const captured = {
  name: 'captured', color: '#7a8cff', length: 900, impact: 90,
  sounds: [[0, 'tap', 0.4, 0], [85, 'shutter', 0.9, [12, 50, 18]]],
  draw(time, id) {
    const press = during(time, 0, 80, 'out') * (1 - during(time, 150, 300));
    const shut = hop(time, 30, 95, 230);
    const wide = 1 + 0.05 * press - 0.03 * hop(time, 150, 240, 440);
    return `<g ${move({ wide, high: 1 - 0.09 * press + 0.05 * hop(time, 150, 250, 480), from: [32, 52] })}><g ${move({ y: 3.5 * press })}>${solid(box(23, 11.5, 18, 14, 5))}</g>${cut(id, solid(box(8, 17.5, 48, 35, 9)), solid(circle(32, 35, 10.5)))}
      <g ${move({ wide: 1 + 1.05 * shut, from: [32, 35] })}>${solid(circle(32, 35, 5.4))}</g></g>`;
  },
};
