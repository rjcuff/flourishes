import { during, hit } from '../engine/motion.js';
import { bit, logo, visit } from './logo.js';

const ART = '<g transform="matrix(1.95833 0 0 1.95833 8.5 8.5)"><path d="M4 20a4 4 0 014-4h4v4a4 4 0 01-8 0z" fill="#24CB71"/><path d="M12 0v8h4a4 4 0 000-8h-4z" fill="#FF7237"/><path d="M15.967 16a4 4 0 100-8 4 4 0 000 8z" fill="#00B6FF"/><path d="M4 4a4 4 0 004 4h4V0H8a4 4 0 00-4 4z" fill="#FF3737"/><path d="M4 12a4 4 0 004 4h4V8H8a4 4 0 00-4 4z" fill="#874FFF"/></g>';
const CURSOR = 'M0 0l12.5 4.6-5.4 2.3-2.3 5.6z';

// A cursor picks it up.
export const figma = logo({
  name: 'figma', color: '#A259FF', length: 1000, impact: 270,
  sounds: [[0, 'pick', 0.7, 8], [265, 'drop', 0.8, 20]],
  art: ART,
  pose(time) {
    const lift = during(time, 0, 130, 'out') - during(time, 170, 270, 'in');
    return { y: -5 * lift, size: 1 + 0.13 * lift - 0.07 * hit(time - 270, 3.6, 0.42) };
  },
  extra(time) {
    const lift = during(time, 0, 130, 'out') - during(time, 170, 270, 'in');
    const away = during(time, 420, 720, 'in');
    return bit(CURSOR, { x: 47 + 12 * away, y: 47 - 5 * lift + 8 * away, size: visit(time, 0, 720, 120), color: '#0D99FF' });
  },
});
