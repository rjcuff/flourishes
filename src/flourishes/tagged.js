import { during, hit } from '../engine/motion.js';
import { circle, cut, move, solid } from '../engine/shapes.js';

const TAG = 'M14 18.5a4.5 4.5 0 0 1 4.5-4.5h12.3a6 6 0 0 1 4.2 1.8L49.7 30.5a5 5 0 0 1 0 7L37.5 49.7a5 5 0 0 1-7 0L15.8 35a6 6 0 0 1-1.8-4.2z';

// It swings on its string, wide at first, until it hangs still.
export const tagged = {
  name: 'tagged', color: '#ff6f91', length: 1400, impact: 50,
  sounds: [[40, 'pick', 0.8, 16], [330, 'tick', 0.4, 6], [620, 'tick', 0.25, 0]],
  draw(time, id) {
    const swing = hit(time, 1.7, 0.16) * (1 - during(time, 700, 1350, 'linear'));
    return `<g ${move({ turn: 30 * swing, from: [23.5, 23.5] })}>${cut(id, solid(TAG, { corner: 5 }), solid(circle(23.5, 23.5, 4.3)))}</g>`;
  },
};
