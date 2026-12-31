import { during, hit, hop } from '../engine/motion.js';
import { circle, cut, line, move, solid, weigh } from '../engine/shapes.js';

// The hand runs once around the clock and stops hard. The bells feel it.
export const reminded = {
  name: 'reminded', color: '#ff8f3f', length: 1050, impact: 230,
  sounds: [[0, 'wind', 0.5, 10], [110, 'wind', 0.6, 0], [225, 'notch', 0.9, 24]],
  draw(time, id) {
    const turn = 360 * during(time, 0, 230, 'in') + 14 * hit(time - 230, 3.4, 0.35);
    const shake = 11 * hit(time - 235, 3, 0.2) * (1 - during(time, 600, 1000, 'linear'));
    const bells = 1 + 0.22 * hop(time, 230, 300, 540);
    return `<g ${move(weigh(time, { hit: 230, size: 0.1, turn: 0 }))}><g ${move({ turn: shake, from: [32, 54] })}><g ${move({ wide: bells, from: [32, 35] })}>${line('M9.5 19.5l8.5-8M54.5 19.5l-8.5-8', { width: 6 })}</g>
      ${line('M18.5 50.5 15 54.5M45.5 50.5l3.5 4')}${cut(id, solid(circle(32, 34, 20.5)), `${line('M32 34h7')}<g ${move({ turn: time >= 1000 ? 0 : turn, from: [32, 34] })}>${line('M32 34V23')}</g>`)}</g></g>`;
  },
};
