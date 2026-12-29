import { during, hit, mix } from '../engine/motion.js';
import { circle, cut, line, move, solid } from '../engine/shapes.js';

const RAYS = Array.from({ length: 8 }, (_, i) => i * 45);

// The rays go in, the sun grows, and the night takes a bite out of it.
export const dimmed = {
  name: 'dimmed', color: '#9d8cff', length: 950, impact: 30, keeps: true, toggles: true,
  sounds: [[0, 'tap', 0.4, 0], [35, 'close', 0.7, 14]],
  draw(time, id, fill) {
    const rays = 1 - during(fill, 0, 0.55);
    const night = during(fill, 0.15, 1);
    const rock = fill * hit(time - 140, 2.6, 0.3) * (1 - during(time, 600, 900));
    const bite = solid(circle(mix(66, 43, night).toFixed(2), mix(2, 21, night).toFixed(2), 17));
    return `<g ${move({ turn: 40 * during(fill, 0, 1) })}>${RAYS.map((turn) => `<g ${move({ turn, wide: 0.7 + 0.3 * rays })}>${line('M32 13.5V9', { draw: rays })}</g>`).join('')}</g>
      <g ${move({ turn: -14 * rock })}>${cut(id, solid(circle(32, 32, mix(11, 22, night).toFixed(2))), bite)}</g>`;
  },
};
