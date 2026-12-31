import { during, hop, spring } from '../engine/motion.js';
import { box, move, solid, weigh } from '../engine/shapes.js';

const TILES = [[-1, -1], [1, -1], [1, 1], [-1, 1]];

// The four rooms move together, trade places, and spread out again.
export const switched = {
  name: 'switched', color: '#6f7dff', length: 1250, impact: 150,
  sounds: [[0, 'pick', 0.5, 10], [145, 'drop', 0.8, 20], [230, 'tick', 0.5, 10]],
  draw(time) {
    const near = hop(time, 0, 130, 330);
    const turn = time >= 1200 ? 0 : 90 * spring(time - 40, 1.7, 0.42);
    return `<g ${move(weigh(time, { hit: 130, size: 0.07, turn: 0 }))}><g ${move({ turn })}>${TILES.map(([x, y]) => `<g ${move({ x: -3 * near * x, y: -3 * near * y, wide: 1 - 0.2 * near, from: [32 + 11.5 * x, 32 + 11.5 * y] })}>${solid(box(32 + 11.5 * x - 9.5, 32 + 11.5 * y - 9.5, 19, 19, 6))}</g>`).join('')}</g></g>`;
  },
};
