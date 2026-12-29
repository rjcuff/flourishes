import { clamp, during, mix, spring } from '../engine/motion.js';
import { move, solid, TONE } from '../engine/shapes.js';

// Leans back, leaves in a curve, and the next one glides in.
export const sent = {
  name: 'sent', color: '#3b9eff', length: 1200, impact: 110,
  sounds: [[105, 'send', 0.9, [10, 40, 16]]],
  draw(time) {
    const back = during(time, 0, 110, 'out') - during(time, 110, 160, 'in');
    const out = during(time, 110, 300, 'in');
    const home = clamp(spring(time - 380, 1.8, 0.8));
    const isGone = time >= 300;
    const place = isGone
      ? { x: mix(-20, 0, home), y: mix(14, 0, home), turn: mix(12, 0, home) }
      : { x: 30 * out - 4 * back, y: 3 * back + 5 * Math.sin(Math.PI * out) - 30 * out, turn: 4 * back - 8 * out };
    return `<g opacity="${isGone ? during(time, 380, 520, 'out') : 1 - during(time, 190, 295, 'linear')}" ${move(place)}>
      <g opacity="${TONE}">${solid('M53 11 28.5 35.5 37 52z', { corner: 5 })}</g>${solid('M53 11 12 26l16.5 9.5z', { corner: 5 })}</g>`;
  },
};
