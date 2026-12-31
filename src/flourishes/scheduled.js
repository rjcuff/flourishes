import { during, hop, mix, spring } from '../engine/motion.js';
import { box, cut, line, move, solid, weigh } from '../engine/shapes.js';

// A page flips over, and the day is marked.
export const scheduled = {
  name: 'scheduled', color: '#f2555a', length: 1200, impact: 210,
  sounds: [[0, 'tap', 0.4, 10], [205, 'shutter', 0.7, [10, 50, 16]], [330, 'tick', 0.6, 10]],
  draw(time, id) {
    const flip = hop(time, 0, 120, 210);
    const land = time < 210 ? 1 - 0.08 * during(time, 100, 210) : 0.92 + 0.08 * spring(time - 210, 2.4, 0.32);
    const isMarked = time > 120 && time < 1060;
    const check = during(time, 230, 420, 'out') * (1 - during(time, 960, 1050, 'in'));
    const day = isMarked ? 0 : mix(0, 1, time <= 120 ? 1 - during(time, 60, 120, 'linear') : during(time, 1060, 1150, 'out'));
    return `<g ${move(weigh(time, { hit: 210, size: 0.1, turn: 3 }))}><g ${move({ wide: land })}>${line('M21.5 9.5v8M42.5 9.5v8')}${solid('M11 24v-2a8 8 0 0 1 8-8h26a8 8 0 0 1 8 8v2z')}
      <g ${move({ high: 1 - 0.6 * flip, from: [32, 28] })}>${cut(id, solid('M11 28.5h42V47a8 8 0 0 1-8 8H19a8 8 0 0 1-8-8z'), `<g opacity="${day}">${solid(box(36, 39, 9, 9, 3))}</g>${line('M24.5 41.5l5.5 5.5 10-11', { draw: check })}`)}</g></g></g>`;
  },
};
