import { during, hit, hop } from '../engine/motion.js';
import { circle, cut, line, move, solid, weigh } from '../engine/shapes.js';

// The sign rocks on its foot, and what it has to say jumps up.
export const warned = {
  name: 'warned', color: '#ffae1f', length: 1100, impact: 60, keeps: true,
  sounds: [[55, 'warning', 0.9, [26, 90, 26]]],
  draw(time, id) {
    const rock = hit(time, 2.3, 0.17) * (1 - during(time, 600, 1000, 'linear'));
    const jump = hop(time, 40, 130, 280) + 0.6 * hop(time, 280, 350, 480);
    return `<g ${move(weigh(time, { hit: 60, size: 0.09, turn: 0 }))}><g ${move({ turn: 12 * rock, wide: 1 + 0.04 * hop(time, 0, 90, 300), from: [32, 53] })}>${cut(id, solid('M32 14.5 52.5 49.5h-41z', { corner: 9 }), `<g ${move({ y: -4 * jump })}>${line('M32 25v9.5', { width: 5.5 })}</g>${solid(circle(32, 44, 3.3))}`)}</g></g>`;
  },
};
