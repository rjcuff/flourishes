import { during, spring } from '../engine/motion.js';
import { bit, logo, visit } from './logo.js';

const ART = '<g transform="matrix(1.66667 0 0 1.66667 12 12)"><path d="M14.234 10.162 22.977 0h-2.072l-7.591 8.824L7.251 0H.258l9.168 13.343L.258 24H2.33l8.016-9.318L16.749 24h6.993zm-2.837 3.299-.929-1.329L3.076 1.56h3.182l5.965 8.532.929 1.329 7.754 11.09h-3.182z" fill="currentColor"/></g>';
const DASH = 'M-3-1.2h6a1.2 1.2 0 0 1 0 2.4h-6a1.2 1.2 0 0 1 0-2.4z';

// Pulled tight, and let go.
export const x = logo({
  name: 'x', color: 'currentColor', length: 700, impact: 70,
  sounds: [[65, 'snap', 0.9, [8, 20, 14]]],
  art: ART,
  pose: (time) => ({ size: time < 70 ? 1 - 0.2 * during(time, 0, 70, 'out') : 0.8 + 0.2 * spring(time - 70, 5, 0.42) }),
  extra: (time) => [[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([x, y]) => {
    const out = 21 + 10 * during(time, 70, 300, 'out');
    return bit(DASH, { x: 32 + x * out, y: 32 + y * out, turn: x * y * 45, size: visit(time, 70, 400, 220) });
  }).join(''),
});
