import { during, hop } from '../engine/motion.js';
import { cut, move, solid, weigh } from '../engine/shapes.js';

const PAGE = 'M36 20c4.3-3.5 9.8-5 17-4.7V46c-7.2-.3-12.7 1.2-17 4.7z';
const LEFT = 'M28 20c-4.3-3.5-9.8-5-17-4.7V46c7.2-.3 12.7 1.2 17 4.7z';

// One page turns over.
export const read = {
  name: 'read', color: '#8a7bff', length: 1050, impact: 35,
  sounds: [[30, 'tick', 0.4, 6], [455, 'close', 0.6, 14]],
  draw(time, id) {
    const at = time >= 900 ? 0 : time; // on the left it looks like the page that was there
    const over = during(at, 20, 460, 'inOut');
    const wide = Math.cos(Math.PI * over);
    const lift = Math.sin(Math.PI * over);
    const land = hop(time, 455, 510, 700);
    const page = `<g ${move({ wide, y: -5 * lift, high: 1 + 0.06 * lift, turn: 0, from: [32, 50] })}>${solid(PAGE, { corner: 5 })}</g>`;
    const air = `<g ${move({ wide, y: -5 * lift, high: 1 + 0.06 * lift, turn: 0, from: [32, 50] })}>${solid(PAGE, { corner: 5 + 7 * Math.min(1, 4 * lift) })}</g>`;
    return `<g ${move(weigh(time, { hit: 60, size: 0.06, turn: 0 }))}><g ${move({ wide: 1 + 0.03 * land, high: 1 - 0.09 * land, from: [32, 53] })}>${cut(id, solid(LEFT, { corner: 5 }) + solid(PAGE, { corner: 5 }), air)}${page}</g></g>`;
  },
};
