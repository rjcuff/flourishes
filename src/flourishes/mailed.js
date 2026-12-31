import { during, hit, hop, spring } from '../engine/motion.js';
import { box, cut, line, move, solid, squash, tint } from '../engine/shapes.js';

const FLAP = 'M12 20h40L35 34.5a4.6 4.6 0 0 1-6 0z';
const POCKET = 'M9 21.5 28 37.5a6.2 6.2 0 0 0 8 0L55 21.5V46a7 7 0 0 1-7 7H16a7 7 0 0 1-7-7z';

// The flap swings open, a letter comes out to be seen, and it is shut in again.
export const mailed = {
  name: 'mailed', color: '#4d94ff', length: 1350, impact: 50,
  sounds: [[40, 'open', 0.6, 12], [595, 'close', 0.9, 24]],
  draw(time, id, fill) {
    const calm = 1 - during(time, 800, 1300, 'linear');
    const open = during(time, 20, 170) * (1 - during(time, 470, 600, 'in'));
    const out = Math.max(0, spring(time - 110, 2.1, 0.5)) * (1 - during(time, 380, 540, 'in'));
    const high = 1 - 1.85 * open;
    const gulp = 0.08 * hop(time, 0, 70, 170) + 0.13 * hop(time, 590, 640, 750) - 0.05 * hop(time, 700, 800, 960);
    const flapAt = move({ high, from: [32, 19] });
    const flap = solid(FLAP, { corner: 5 });
    const letter = move({ y: -21 * out, turn: -5 * out, from: [32, 40] });
    const back = `<g opacity="${(0.55 * Math.min(1, 6 * open)).toFixed(2)}">${solid(box(9, 19, 46, 30, 6))}</g>`;
    const page = `<g ${letter} opacity="${out > 0.02 ? 1 : 0}">${solid(box(15.5, 21, 33, 25, 4), { color: tint('#fff3d1', fill) })}
      ${line('M22 28.5h20', { width: 3.6, color: '#ffb224' })}${line('M22 35.5h12', { width: 3.6, color: '#ffb224' })}</g>`;
    const isBehind = high < 0;
    return `<g ${move({ ...squash(gulp), turn: 5 * hit(time - 50, 1.9, 0.24) * calm })}>${back}<g opacity="${isBehind ? 0.8 : 0}"><g ${flapAt}>${flap}</g></g>${page}
      ${cut(id, solid(POCKET, { corner: 4 }), `<g opacity="${isBehind ? 0 : 1}"><g ${flapAt}>${solid(FLAP, { corner: 12 })}</g></g>`)}<g opacity="${isBehind ? 0 : 1}"><g ${flapAt}>${flap}</g></g></g>`;
  },
};
