import { during, hit, hop, spring } from '../engine/motion.js';
import { cut, line, move, solid } from '../engine/shapes.js';

const BULB = 'M32 10a17.5 17.5 0 0 1 10.3 31.6c-1.6 1.2-2.3 2.3-2.3 3.9H24c0-1.6-.7-2.7-2.3-3.9A17.5 17.5 0 0 1 32 10z';
const RAYS = [-68, -34, 0, 34, 68];

// The bulb stretches up, and the light jumps out of it.
export const inspired = {
  name: 'inspired', color: '#ffc02e', length: 1100, impact: 110,
  sounds: [[0, 'tap', 0.4, 0], [105, 'on', 0.9, 20]],
  draw(time, id) {
    const up = time < 110 ? -0.07 * during(time, 0, 100, 'out') : -0.07 + 0.07 * spring(time - 110, 2.1, 0.28);
    const sway = hit(time - 110, 1.9, 0.22) * (1 - during(time, 650, 1050, 'linear'));
    const rays = RAYS.map((turn, i) => {
      const start = 120 + 22 * Math.abs(i - 2);
      const far = during(time < 640 ? time : 0, start, start + 330, 'out');
      return `<g ${move({ turn, from: [32, 27] })} opacity="${far > 0 ? (1 - during(time, start + 180, start + 420)).toFixed(2) : 0}">${line(`M32 ${(6 - 5 * far).toFixed(2)}v${(-0.1 - 4.5 * Math.sin(Math.PI * far)).toFixed(2)}`, { width: 4 })}</g>`;
    }).join('');
    return `${rays}<g ${move({ turn: 7 * sway, wide: 1 - 0.7 * up, high: 1 + up, from: [32, 56] })}>${cut(id, solid(BULB), line('M25.5 28l6.5 6 6.5-6M32 34v13', { width: 3.6 }))}${line('M26.5 53.5h11')}</g>`;
  },
};
