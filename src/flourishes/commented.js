import { during, hop, spring } from '../engine/motion.js';
import { cut, line, move, solid, weigh } from '../engine/shapes.js';

const BUBBLE = 'M20 11h24a10 10 0 0 1 10 10v14a10 10 0 0 1-10 10H31l-9.2 8.3a1.9 1.9 0 0 1-3.2-1.4V45A9 9 0 0 1 10 36V21a10 10 0 0 1 10-10z';

// The old words go, the bubble pops up from its tail, and the new words are written in it.
export const commented = {
  name: 'commented', color: '#3aa0ff', length: 1050, impact: 130,
  sounds: [[125, 'pop', 0.9, 18], [240, 'key', 0.35, 10], [370, 'key', 0.45, 10]],
  draw(time, id) {
    const duck = during(time, 0, 100, 'out');
    const size = time < 100 ? 1 - 0.07 * duck : 0.93 + 0.07 * spring(time - 100, 2.3, 0.32);
    const clear = 1 - during(time, 0, 90, 'out');
    const first = time < 130 ? clear : during(time, 230, 400, 'out');
    const second = time < 130 ? clear : during(time, 360, 500, 'out');
    return `<g ${move(weigh(time, { hit: 100, size: 0.1, turn: 4, from: [20, 52] }))}><g ${move({ wide: size, turn: -7 * hop(time, 100, 210, 460), from: [20, 52] })}>${cut(id, solid(BUBBLE), line('M21.5 23.5h21', { draw: first }) + line('M21.5 33h12', { draw: second }))}</g></g>`;
  },
};
