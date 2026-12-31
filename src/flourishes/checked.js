import { during, hit } from '../engine/motion.js';
import { TONE, box, cut, line, move, solid, weigh } from '../engine/shapes.js';

const BOX = box(11, 11, 42, 42, 12);

// The box fills from the middle, and the check is written in it.
export const checked = {
  name: 'checked', color: '#2ebd63', length: 1000, impact: 60, keeps: true, toggles: true,
  sounds: [[0, 'tap', 0.4, 0], [65, 'pop', 0.8, 16]],
  draw(time, id, fill) {
    const full = during(fill, 0, 0.8, 'out');
    const give = fill * hit(time - 80, 2.6, 0.26) * (1 - during(time, 550, 950));
    const check = line('M22 33l7 7 13.5-14.5', { width: 5.5, draw: during(fill, 0.35, 1) });
    return `<g ${move(weigh(time, { hit: 70, size: 0.1, turn: 4 }))}><g ${move({ wide: 1 + 0.05 * give })}><g opacity="${(TONE + (1 - TONE) * (1 - full)).toFixed(2)}">${line(box(13.5, 13.5, 37, 37, 9.5), { draw: 1 })}</g>
      <g opacity="${full > 0.01 ? 1 : 0}" ${move({ wide: 0.5 + 0.5 * full })}>${cut(id, solid(BOX), check)}</g></g></g>`;
  },
};
