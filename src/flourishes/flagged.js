import { during, hit } from '../engine/motion.js';
import { line, move, solid } from '../engine/shapes.js';

// A gust of wind runs through the flag.
export const flagged = {
  name: 'flagged', color: '#ff5b52', length: 1300, impact: 40,
  sounds: [[35, 'open', 0.7, 16], [300, 'tick', 0.35, 6]],
  draw(time) {
    const calm = 1 - during(time, 700, 1250, 'linear');
    const gust = hit(time, 1.9, 0.12) * calm;
    const late = hit(time - 90, 1.9, 0.12) * calm;
    const last = hit(time - 170, 1.9, 0.12) * calm;
    const edge = (y) => [y - 4.5 - 6 * gust, y + 4.5 + 9 * late, y - 7 * last].map((value) => value.toFixed(2));
    const [a, b, c] = edge(15);
    const [d, e, f] = edge(37);
    const far = (51 - 3 * Math.abs(last)).toFixed(2);
    return `<g ${move({ turn: 3 * gust, from: [15, 56] })}>${line('M14.5 10.5V54.5')}${solid(`M20.5 15C30 ${a} 40 ${b} ${far} ${c}V${f}C40 ${e} 30 ${d} 20.5 37z`, { corner: 5 })}</g>`;
  },
};
