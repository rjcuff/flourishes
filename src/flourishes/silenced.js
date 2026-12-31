import { during, hit, hop } from '../engine/motion.js';
import { box, line, move, solid, weigh } from '../engine/shapes.js';

const SLASH = 'M14 14l36 36';

// The mic ducks and shakes its head, and a line goes through it.
export const silenced = {
  name: 'silenced', color: '#ff6f61', length: 950, impact: 100, keeps: true, toggles: true,
  sounds: [[0, 'tap', 0.4, 0], [95, 'off', 0.8, 16]],
  draw(time, id, fill) {
    const draw = during(fill, 0.1, 1, 'out');
    const shake = fill * hit(time, 3.2, 0.18) * (1 - during(time, 480, 850));
    return `<g ${move(weigh(time, { hit: 90, size: 0.1, turn: 0 }))}><mask id="${id}-air" maskUnits="userSpaceOnUse" x="0" y="0" width="64" height="64"><path d="M0 0h64v64H0z" fill="#fff"/><g color="#000">${line(SLASH, { width: 14, draw })}</g></mask>
      <g mask="url(#${id}-air)"><g ${move({ turn: 11 * shake, high: 1 - 0.09 * hop(time, 0, 90, 300), wide: 1 + 0.06 * hop(time, 0, 90, 300), from: [32, 54] })}>${solid(box(23, 8.5, 18, 30, 9))}${line('M15.5 30.5a16.5 16.5 0 0 0 33 0M32 47v7M25 54.5h14')}</g></g>${line(SLASH, { draw })}</g>`;
  },
};
