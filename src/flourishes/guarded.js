import { during, hit, hop, mix } from '../engine/motion.js';
import { circle, cut, line, move, solid } from '../engine/shapes.js';

const SHIELD = 'M32 11.5 48.5 17v13.5c0 10-6.5 17.5-16.5 22-10-4.5-16.5-12-16.5-22V17z';

// Something flies at it, and bounces right off.
export const guarded = {
  name: 'guarded', color: '#4f8df5', length: 1100, impact: 150,
  sounds: [[0, 'tap', 0.3, 0], [145, 'lock', 0.9, 26]],
  draw(time, id) {
    const calm = 1 - during(time, 600, 1050, 'linear');
    const give = hit(time - 150, 2.3, 0.24) * calm;
    const off = during(time, 150, 520, 'out');
    const ball = time < 150 ? { x: mix(-14, 9, during(time, 10, 150, 'linear')), y: mix(6, 25, during(time, 10, 150, 'linear')) } : { x: 9 - 21 * off, y: 25 - 12 * hop(time, 150, 290, 520) + 16 * during(time, 150, 520, 'in') };
    const seen = time > 5 && time < 520 ? 1 - during(time, 330, 510, 'linear') : 0;
    return `<g ${move(seen > 0 ? { ...ball, from: [0, 0] } : { from: [0, 0] })} opacity="${seen.toFixed(2)}">${solid(circle(0, 0, 4.5))}</g>
      <g ${move({ x: 5 * give, turn: 8 * give, wide: 1 - 0.1 * hop(time, 145, 175, 330), from: [32, 55] })}>${cut(id, solid(SHIELD, { corner: 8 }), line('M23 32l6.5 6.5L42 25', { width: 5.5 }))}</g>`;
  },
};
