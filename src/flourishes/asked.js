import { during, hop, mix } from '../engine/motion.js';
import { circle, cut, line, move, solid, weigh } from '../engine/shapes.js';

const HOOK = 'M24.8 25.6a7.3 7.3 0 1 1 11.4 6c-2.7 1.8-4.2 3.1-4.2 6';

// Tilts its head, draws the question again, and the dot bounces under it.
export const asked = {
  name: 'asked', color: '#5b8cff', length: 1100, impact: 90,
  sounds: [[85, 'pop', 0.8, 14], [430, 'tick', 0.8, 12]],
  draw(time, id) {
    const hook = time < 95 ? 1 - during(time, 0, 85, 'in') : during(time, 110, 380, 'out');
    const fall = time < 95 ? 0 : mix(-15, 0, during(time, 300, 430, 'in')) - 5 * hop(time, 430, 520, 620) - 1.6 * hop(time, 620, 670, 725);
    const seen = time < 95 ? 1 - during(time, 20, 85, 'linear') : during(time, 300, 350, 'linear');
    return `<g ${move(weigh(time, { hit: 90, size: 0.09, turn: 0 }))}><g ${move({ turn: 13 * hop(time, 60, 230, 640), from: [32, 54] })}>${cut(id, solid(circle(32, 32, 22.5)), `${line(HOOK, { draw: hook })}<g opacity="${seen.toFixed(2)}" ${move({ y: fall })}>${solid(circle(32, 45.2, 3.2))}</g>`)}</g></g>`;
  },
};
