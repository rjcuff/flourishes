import { during, hit, mix } from '../engine/motion.js';
import { line } from '../engine/shapes.js';

// The point goes up through the middle, a bit too far, and back.
export const expanded = {
  name: 'expanded', color: '#4a9dff', length: 750, impact: 30, keeps: true, toggles: true,
  sounds: [[0, 'tap', 0.4, 0], [35, 'notch', 0.7, 12]],
  draw(time, id, fill) {
    const turn = during(fill, 0, 1) + 0.16 * fill * hit(time - 130, 3.4, 0.32) * (1 - during(time, 480, 700));
    const point = mix(40, 24, turn).toFixed(2);
    const ends = mix(25, 39, turn).toFixed(2);
    return line(`M16 ${ends}L32 ${point}L48 ${ends}`, { width: 5.5 });
  },
};
