import { during, spring } from '../engine/motion.js';
import { bit, logo, visit } from './logo.js';

const ART = '<g transform="matrix(1.83333 0 0 1.83333 10 10)"><path d="M2.886 4.18A11.982 11.982 0 0 1 11.99 0C18.624 0 24 5.376 24 12.009c0 3.64-1.62 6.903-4.18 9.105L2.887 4.18ZM1.817 5.626l16.556 16.556c-.524.33-1.075.62-1.65.866L.951 7.277c.247-.575.537-1.126.866-1.65ZM.322 9.163l14.515 14.515c-.71.172-1.443.282-2.195.322L0 11.358a12 12 0 0 1 .322-2.195Zm-.17 4.862 9.823 9.824a12.02 12.02 0 0 1-9.824-9.824Z" fill="#5E6AD2"/></g>';
const STREAK = 'M-5-1.1h10a1.1 1.1 0 0 1 0 2.2h-10a1.1 1.1 0 0 1 0-2.2z';

// Away and back, with a trail.
export const linear = logo({
  name: 'linear', color: '#5E6AD2', length: 780, impact: 95,
  sounds: [[0, 'tick', 0.5, 0], [90, 'on', 0.8, 16]],
  art: ART,
  pose(time) {
    const away = time < 95 ? 6 * during(time, 0, 95, 'out') : 6 - 6 * spring(time - 95, 3.2, 0.62);
    return { x: -away, y: away };
  },
  extra: (time) => [-9, 0, 9].map((side, i) => {
    const back = during(time, 95, 330, 'out');
    return bit(STREAK, { x: 13 - 5 * back + side * 0.75, y: 51 + 5 * back + side * 0.75, turn: -45, size: visit(time, 90 + i * 25, 430 + i * 25, 220), color: '#5E6AD2' });
  }).join(''),
});
