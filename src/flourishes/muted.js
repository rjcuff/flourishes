import { during, hit } from '../engine/motion.js';
import { line, move, solid, weigh } from '../engine/shapes.js';

// The waves go back in, and a cross takes their place.
export const muted = {
  name: 'muted', color: '#ff6f61', length: 950, impact: 30, keeps: true, toggles: true,
  sounds: [[0, 'tap', 0.4, 0], [35, 'off', 0.8, 16]],
  draw(time, id, fill) {
    const waves = 1 - during(fill, 0, 0.5);
    const cross = during(fill, 0.4, 1, 'out');
    const shake = fill * hit(time - 120, 3.4, 0.22) * (1 - during(time, 550, 900));
    return `<g ${move(weigh(time, { hit: 60, size: 0.09, turn: 4 }))}><g ${move({ wide: 1 - 0.12 * fill * Math.max(0, shake), from: [12, 32] })}>${solid('M11 26.5h7.5L29 18v28l-10.5-8.5H11z', { corner: 6 })}</g>
      <g ${move({ x: -4 * (1 - waves) })}>${line('M39.5 25.5c3.4 3.8 3.4 9.2 0 13', { draw: waves })}${line('M47 19c7.4 7.6 7.4 18.4 0 26', { draw: waves })}</g>
      <g ${move({ x: 4 * shake })}>${line('M40.5 25.5l13 13M53.5 25.5l-13 13', { draw: cross })}</g></g>`;
  },
};
