import { during, hop, mix, spring } from '../engine/motion.js';
import { cut, line, move, solid, weigh } from '../engine/shapes.js';

const CUP = 'M19 10h26v14.500a13 13 0 0 1-26 0z';
const STAR = 'M32 14.500l2.3 4.7 5.2.8-3.8 3.6.9 5.2-4.6-2.5-4.6 2.5.9-5.2-3.8-3.6 5.2-.8z';

// The cup is held up for a moment, comes down on its foot, and the star turns in.
export const won = {
  name: 'won', color: '#f5b82e', length: 1350, impact: 240, keeps: true,
  sounds: [[0, 'pick', 0.5, 10], [235, 'success', 0.9, [26, 60, 14]]],
  draw(time, id) {
    const up = hop(time, 0, 130, 240);
    const dip = hop(time, 238, 300, 540);
    const isAway = time > 120; // the old star is gone, the new one comes after the hit
    const star = isAway ? spring(time - 250, 2.4, 0.5) : 1 - during(time, 0, 120, 'out');
    const turn = isAway ? mix(-72, 0, star) : 0;
    return `<g ${move(weigh(time, { hit: 240, size: 0.1, turn: 0 }))}><g ${move({ wide: 1 + 0.1 * dip, high: 1 - 0.2 * dip, from: [32, 55] })}>${line('M32 41v8M22.5 53h19')}</g>
      <g ${move({ y: -10 * up + 2 * dip, turn: -8 * up })}>${line('M18 15h-3.500a5 5 0 0 0-5 5c0 6 4.5 9.5 10 10.500M46 15h3.500a5 5 0 0 1 5 5c0 6-4.5 9.5-10 10.5', { width: 4.5 })}
        ${cut(id, solid(CUP, { corner: 5 }), `<g ${move({ turn, wide: Math.max(0, star), from: [32, 22] })}>${solid(STAR, { corner: 1.5 })}</g>`)}</g></g>`;
  },
};
