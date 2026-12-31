import { during, hop } from '../engine/motion.js';
import { TONE, box, cut, line, move, solid, weigh } from '../engine/shapes.js';

const BACK = box(10, 9, 31, 34, 7);
const SHEET = box(23, 21, 31, 34, 7);

// The front page slides over the back one, slides off again, and is signed with a check.
export const copied = {
  name: 'copied', color: '#12b5a4', length: 1700, impact: 120,
  sounds: [[115, 'snap', 0.8, 12], [290, 'tick', 0.7, 12]],
  draw(time, id) {
    const together = time < 120 ? during(time, 0, 120, 'inOut') : 1 - during(time, 120, 340, 'out');
    const check = during(time, 240, 420, 'out') * (1 - during(time, 1330, 1440, 'in'));
    const text = Math.max(1 - during(time, 50, 130, 'linear'), during(time, 1430, 1600, 'out'));
    const place = move({ x: -13 * together, y: -12 * together, turn: -8 * hop(time, 120, 220, 460) });
    return `<g ${move(weigh(time, { hit: 120, size: 0.08, turn: 3 }))}><g ${move({ wide: 1 - 0.06 * hop(time, 70, 130, 300) })}><g opacity="${TONE}">${cut(`${id}-back`, solid(BACK), `<g ${place}>${solid(SHEET, { corner: 8 })}</g>`)}</g>
      <g ${place}>${cut(id, solid(SHEET), `<g opacity="${text}">${line('M32 34h13M32 43h8')}</g>${line('M31 38.5l5 5L46.5 33', { draw: check })}`)}</g></g></g>`;
  },
};
