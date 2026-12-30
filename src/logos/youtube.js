import { during, spring } from '../engine/motion.js';
import { bit, logo, visit } from './logo.js';

const ART = '<g transform="matrix(0.19532 0 0 0.19532 7 14.491)"><path fill="#FF0000" d="M250.346 28.075A32.18 32.18 0 0 0 227.69 5.418C207.824 0 127.87 0 127.87 0S47.912.164 28.046 5.582A32.18 32.18 0 0 0 5.39 28.24c-6.009 35.298-8.34 89.084.165 122.97a32.18 32.18 0 0 0 22.656 22.657c19.866 5.418 99.822 5.418 99.822 5.418s79.955 0 99.82-5.418a32.18 32.18 0 0 0 22.657-22.657c6.338-35.348 8.291-89.1-.164-123.134"/><path fill="#FFFFFF" d="m102.421 128.06l66.328-38.418l-66.328-38.418z"/></g>';
const BAR = 'M0-1.2h42v2.4h-42z';
const DOT = 'M0-2.4a2.4 2.4 0 1 1 0 4.8a2.4 2.4 0 1 1 0-4.8z';

// Presses play, and the bar runs.
export const youtube = logo({
  name: 'youtube', color: '#FF0000', length: 1050, impact: 80,
  sounds: [[75, 'on', 1, 20]],
  art: ART,
  pose: (time) => ({ size: time < 80 ? 1 - 0.1 * during(time, 0, 80, 'out') : 0.9 + 0.1 * spring(time - 80, 3.4, 0.34) }),
  extra(time) {
    const run = during(time, 90, 720);
    const seen = visit(time, 80, 960);
    return `${bit(BAR, { x: 11, y: 56, size: 1, high: seen, seen: 0.25 })}${bit(BAR, { x: 11, y: 56, size: Math.max(0.001, run), high: seen, color: '#FF0000' })}${bit(DOT, { x: 11 + 42 * run, y: 56, size: 1.15 * seen, color: '#FF0000' })}`;
  },
});
