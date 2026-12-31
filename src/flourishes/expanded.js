import { during, hit, mix } from '../engine/motion.js';
import { line, move, weigh } from '../engine/shapes.js';

// The point goes up through the middle, a bit too far, and back.
export const expanded = {
  name: 'expanded', color: '#4a9dff', length: 950, impact: 30, keeps: true, toggles: true,
  sounds: [[0, 'tap', 0.4, 0], [35, 'notch', 0.7, 12]],
  draw(time, id, fill) {
    const turn = during(fill, 0, 1) + 0.36 * fill * hit(time - 110, 2.5, 0.26) * (1 - during(time, 550, 900));
    const point = mix(40, 24, turn).toFixed(2);
    const ends = mix(25, 39, turn).toFixed(2);
    return `<g ${move(weigh(time, { hit: 70, size: 0.1, turn: 0, from: [32, 42] }))}>${line(`M16 ${ends}L32 ${point}L48 ${ends}`, { width: 5.5 })}</g>`;
  },
};
