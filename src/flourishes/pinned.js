import { during, hop, spring } from '../engine/motion.js';
import { line, move, solid, weigh } from '../engine/shapes.js';

const HEAD = 'M23 11.5h18M25.5 11.5v14.6c0 1.6-.7 3-1.9 4l-4.4 3.7c-1.8 1.6-.7 4.7 1.7 4.7h22.2c2.4 0 3.5-3.1 1.7-4.7l-4.4-3.7a5.2 5.2 0 0 1-1.9-4V11.5';
const BODY = 'M25.5 11.5v14.6c0 1.6-.7 3-1.9 4l-4.4 3.7c-1.8 1.6-.7 4.7 1.7 4.7h22.2c2.4 0 3.5-3.1 1.7-4.7l-4.4-3.7a5.2 5.2 0 0 1-1.9-4V11.5z';

// Pulls out, goes in, and trembles for a moment.
export const pinned = {
  name: 'pinned', color: '#ff6b4a', length: 1100, impact: 160, keeps: true, toggles: true,
  sounds: [[0, 'tap', 0.4, 10], [155, 'snap', 0.9, 20]],
  draw(time, id, fill) {
    const out = during(time, 0, 100, 'out') * (1 - during(time, 105, 160, 'in'));
    const give = time < 160 ? 0 : 1 - spring(time - 160, 3.6, 0.24);
    const press = hop(time, 158, 185, 360);
    return `<g ${move(weigh(time, { hit: 160, size: 0.1, turn: 0, from: [32, 55] }))}><g ${move({ turn: 24 + 10 * give * during(time, 160, 175), from: [32, 55] })}><g ${move({ y: 2 - 10 * out + 2 * press })}>
      ${line('M32 39v14')}${line(HEAD)}<g opacity="${fill}">${solid(BODY)}</g></g></g></g>`;
  },
};
