import { during, hit, hop } from '../engine/motion.js';
import { line, move } from '../engine/shapes.js';

// The brackets squeeze, spring apart, and the slash is typed between them.
export const coded = {
  name: 'coded', color: '#8d74ff', length: 900, impact: 100,
  sounds: [[0, 'key', 0.4, 8], [95, 'key', 0.8, 14], [230, 'key', 0.5, 8]],
  draw(time) {
    const calm = 1 - during(time, 550, 850, 'linear');
    const squeeze = during(time, 0, 95, 'out') * (1 - during(time, 95, 150, 'in'));
    const apart = hit(time - 120, 2.4, 0.3) * calm;
    const late = hit(time - 160, 2.4, 0.3) * calm;
    const slash = time < 95 ? 1 - during(time, 0, 90, 'out') : during(time, 150, 330, 'out');
    return `<g ${move({ x: 4 * squeeze - 5.5 * apart, high: 1 - 0.1 * squeeze + 0.06 * apart })}>${line('M20.5 20 9 32l11.5 12', { width: 5.5 })}</g>
      <g ${move({ turn: 9 * hop(time, 160, 300, 560) })}>${line('M27 48.5 37 15.5', { width: 5.5, draw: slash })}</g>
      <g ${move({ x: -4 * squeeze + 5.5 * late, high: 1 - 0.1 * squeeze + 0.06 * late })}>${line('M43.5 20 55 32 43.5 44', { width: 5.5 })}</g>`;
  },
};
