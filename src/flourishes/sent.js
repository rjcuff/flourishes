import { during, hop, spring } from '../engine/motion.js';
import { line, move, solid, TONE } from '../engine/shapes.js';

// Leans back, takes off with a bit of wind behind it, and glides home.
export const sent = {
  name: 'sent', color: '#3b9eff', length: 1100, impact: 110,
  sounds: [[105, 'send', 0.9, [10, 40, 16]]],
  draw(time) {
    const back = during(time, 0, 110, 'out') - during(time, 110, 200, 'inOut');
    const off = during(time, 110, 330, 'out') - spring(time - 330, 1.3, 0.75) * (time > 330 ? 1 : 0);
    const fast = hop(time, 120, 200, 380);
    const wind = during(time, 130, 330, 'out');
    const seen = TONE * hop(time, 120, 220, 480);
    return `<g opacity="${seen}">${line('M20 45l-9 9', { width: 3.5, draw: wind })}${line('M28 52l-6 6', { width: 3.5, draw: wind })}</g>
      <g ${move({ x: 8 * off - 3.5 * back, y: 3 * back - 9 * off, turn: 5 * back - 9 * off, wide: 1 + 0.05 * fast, high: 1 - 0.03 * fast })}>
      <g opacity="${TONE}">${solid('M53 11 28.5 35.5 37 52z', { corner: 5 })}</g>${solid('M53 11 12 26l16.5 9.5z', { corner: 5 })}</g>`;
  },
};
