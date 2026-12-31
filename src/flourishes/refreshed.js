import { during, spring } from '../engine/motion.js';
import { line, move, weigh } from '../engine/shapes.js';

// Winds up, goes round once, and stops with a click.
export const refreshed = {
  name: 'refreshed', color: '#19b89a', length: 1350, impact: 30,
  sounds: [[20, 'wind', 0.6, 10], [415, 'stop', 0.9, 26]],
  draw(time) {
    const wind = -34 * during(time, 0, 110, 'out') * (1 - during(time, 110, 200));
    const round = 360 * during(time, 100, 420, 'inOut');
    const stop = time < 420 ? 0 : 22 * (1 - spring(time - 420, 2.3, 0.3)) * during(time, 415, 450);
    return `<g ${move(weigh(time, { hit: 110, size: 0.08, turn: 0 }))}><g ${move({ turn: (wind + round) % 360 + stop })}>${line('M50.8 27.5A19.5 19.5 0 0 0 16 21l-4 5M13.2 36.5A19.5 19.5 0 0 0 48 43l4-5')}${line('M11.5 13.5V26H24M52.5 50.5V38H40')}</g></g>`;
  },
};
