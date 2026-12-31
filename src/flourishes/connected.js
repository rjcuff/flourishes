import { during, mix, spring } from '../engine/motion.js';
import { line, move, solid, weigh } from '../engine/shapes.js';

// The two ends draw back, and click into each other.
export const connected = {
  name: 'connected', color: '#1fbf8f', length: 1100, impact: 150, keeps: true, toggles: true,
  sounds: [[0, 'tap', 0.4, 0], [145, 'snap', 0.9, [10, 14, 26]]],
  draw(time, id, fill) {
    const back = during(time, 0, 95, 'out') - during(time, 95, 150, 'in');
    const push = time < 150 ? 0 : 1 - spring(time - 150, 2.5, 0.32);
    const apart = mix(4.5, -0.6, fill) + 4.5 * back - 3 * push * fill;
    const prong = mix(7, 0, fill).toFixed(2); // it goes into the other end
    return `<g ${move(weigh(time, { hit: 150, size: 0.06, turn: 0 }))}><g transform="rotate(-45 32 32)"><g ${move({ x: -apart })}>${line('M6 32h8')}${solid('M29.5 20.5H25a11.5 11.5 0 0 0 0 23h4.5z', { corner: 3 })}${line(`M29 27h${prong}M29 37h${prong}`, { width: 4.5 })}</g>
      <g ${move({ x: apart })}>${line('M58 32h-8')}${solid('M36 20.5h3a11.5 11.5 0 0 1 0 23h-3z', { corner: 3 })}</g></g></g>`;
  },
};
