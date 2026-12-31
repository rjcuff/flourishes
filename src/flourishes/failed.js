import { during, hit, hop } from '../engine/motion.js';
import { cut, line, move, solid, weigh } from '../engine/shapes.js';

// A short, firm no.
export const failed = {
  name: 'failed', color: '#f5483b', length: 1000, impact: 45, keeps: true,
  sounds: [[38, 'error', 0.9, [26, 80, 38]]],
  draw(time, id) {
    const shake = hit(time, 4.2, 0.13) * (1 - during(time, 350, 750, 'linear'));
    const cross = 1 + 0.15 * hop(time, 0, 70, 260);
    return `<g ${move(weigh(time, { hit: 45, size: 0.07, turn: 0 }))}><g ${move({ x: 5 * shake, turn: 6 * shake, from: [32, 54] })}>${cut(id, solid('M23.5 12h17L52 23.5v17L40.5 52h-17L12 40.5v-17z', { corner: 6 }), `<g ${move({ x: -1.5 * shake, wide: cross })}>${line('M25 25l14 14M39 25 25 39', { width: 5.5 })}</g>`)}</g></g>`;
  },
};
