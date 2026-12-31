import { during, hop } from '../engine/motion.js';
import { circle, cut, line, move, solid, weigh } from '../engine/shapes.js';

const EYE = 'M8.5 32C13.4 22.6 22 16.5 32 16.5S50.6 22.6 55.5 32C50.6 41.4 42 47.5 32 47.5S13.4 41.4 8.5 32z';
const SLASH = 'M14 14l36 36';

// The eye blinks, and a line goes through it.
export const hidden = {
  name: 'hidden', color: '#93a0b8', length: 900, impact: 110, keeps: true, toggles: true,
  sounds: [[0, 'tap', 0.4, 10], [105, 'close', 0.8, 14]],
  draw(time, id, fill) {
    const blink = hop(time, 0, 110, 280);
    const draw = during(fill, 0.1, 1, 'out');
    // The line needs a little air around it, so it cuts the eye first.
    return `<g ${move(weigh(time, { hit: 110, size: 0.06, turn: 3 }))}><mask id="${id}-air" maskUnits="userSpaceOnUse" x="0" y="0" width="64" height="64"><path d="M0 0h64v64H0z" fill="#fff"/><g color="#000">${line(SLASH, { width: 14, draw })}</g></mask>
      <g mask="url(#${id}-air)"><g ${move({ high: 1 - 0.85 * blink + 0.1 * hop(time, 250, 340, 560), wide: 1 + 0.06 * blink })}>${cut(id, solid(EYE, { corner: 5 }), solid(circle(32, 32, 9)))}${solid(circle(32, 32, 4.5))}</g></g>${line(SLASH, { draw })}</g>`;
  },
};
