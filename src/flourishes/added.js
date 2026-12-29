import { during, hop, mix } from '../engine/motion.js';
import { circle, cut, line, move, solid } from '../engine/shapes.js';

const BAG = 'M18 22h28a5 5 0 0 1 5 4.6l1.7 22.6a6 6 0 0 1-6 6.4H17.3a6 6 0 0 1-6-6.4L13 26.6a5 5 0 0 1 5-4.6z';

// Something drops into the bag. The bag dips, and its handle follows a moment later.
export const added = {
  name: 'added', color: '#f761a1', length: 1050, impact: 230,
  sounds: [[0, 'pick', 0.5, 10], [225, 'drop', 0.9, 24]],
  draw(time, id) {
    const falling = time > 228 ? 0 : time; // once it is in, it waits above for the next time
    const fall = during(falling, 60, 230, 'in');
    const dip = hop(time, 220, 280, 480);
    const late = hop(time, 250, 330, 560);
    return `<g ${move({ y: 2.5 * late })}>${line('M23 22v-3.5a9 9 0 0 1 18 0V22')}</g>
      <g ${move({ y: mix(-4, 32, fall) })} opacity="${during(falling, 10, 90, 'out')}">${solid(circle(32, 0, 5.5))}</g>
      <g ${move({ y: 2 * dip, wide: 1 + 0.025 * dip, high: 1 - 0.035 * dip, from: [32, 56] })}>${cut(id, solid(BAG), line(`M24 31c0 ${10 + 3 * dip} 16 ${10 + 3 * dip} 16 0`))}</g>`;
  },
};
