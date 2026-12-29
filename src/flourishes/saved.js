import { during, hop, spring } from '../engine/motion.js';
import { line, move, solid } from '../engine/shapes.js';

// The tail of the ribbon hangs a little behind the rest of it.
const getRibbon = (tail) => `M16 16a6 6 0 0 1 6-6h20a6 6 0 0 1 6 6v36L32 ${41 + tail} 16 52z`;

// Lifts, drops into place, and the color runs down it like ink.
export const saved = {
  name: 'saved', color: '#ffb224', length: 1050, impact: 150, keeps: true, toggles: true,
  sounds: [[0, 'tap', 0.4, 10], [145, 'drop', 0.9, 24]],
  draw(time, id, fill) {
    const lift = hop(time, 0, 80, 150);
    const settle = time < 150 ? 0 : 1 - spring(time - 150, 4, 0.4);
    const ribbon = getRibbon(4 * lift - 5 * settle * during(time, 150, 190));
    return `<g ${move({ y: -5 * lift + 2 * settle * during(time, 150, 180) })}>${line(ribbon)}
      <clipPath id="${id}-ink"><rect x="8" y="4" width="48" height="${54 * fill}"/></clipPath><g clip-path="url(#${id}-ink)">${solid(ribbon, { corner: 5 })}</g></g>`;
  },
};
