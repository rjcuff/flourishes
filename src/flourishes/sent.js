import { during, mix, spring } from '../engine/motion.js';
import { line, move, solid, TONE } from '../engine/shapes.js';

const SIZE = 14; // of the loop
const SHARE = 0.62; // of the way is the loop, and the rest is straight out
const SLANT = Math.SQRT1_2;

// Leans back, flies a loop, leaves, and the next one glides in.
export const sent = {
  name: 'sent', color: '#3b9eff', length: 1350, impact: 100,
  sounds: [[95, 'send', 0.9, [10, 40, 16]], [900, 'tick', 0.3, 0]],
  draw(time) {
    const back = during(time, 0, 100, 'out') - during(time, 100, 170, 'in');
    const way = during(time, 100, 620, 'in') * 0.55 + during(time, 100, 620, 'linear') * 0.45;
    const angle = 2 * Math.PI * Math.min(1, way / SHARE);
    const out = Math.max(0, way - SHARE) / (1 - SHARE);
    const isGone = time >= 620;
    const home = spring(time - 700, 1.7, 0.62);
    // Up and to the right, round to the left, and back to where it was.
    const along = SIZE * Math.sin(angle) + 52 * out - 6 * back;
    const aside = SIZE * (1 - Math.cos(angle));
    const place = isGone
      ? { x: mix(-30, 0, home), y: mix(20, 0, home), turn: mix(16, 0, home) }
      : { x: SLANT * (along - aside), y: -SLANT * (along + aside), turn: (-180 / Math.PI) * angle + 7 * back, wide: 1 - 0.16 * Math.sin(angle / 2) };
    const seen = isGone ? during(time, 700, 820, 'out') : 1 - during(time, 540, 615, 'linear');
    const trail = isGone ? 1 : Math.min(1, way / SHARE);
    const [x, y] = [28, 36];
    const [endX, endY] = [x - 2 * SIZE * SLANT, y - 2 * SIZE * SLANT];
    const loop = `M${x} ${y}A${SIZE} ${SIZE} 0 0 0 ${endX.toFixed(2)} ${endY.toFixed(2)}A${SIZE} ${SIZE} 0 0 0 ${x} ${y}`;
    return `<g opacity="${time > 130 ? TONE * (1 - during(time, 480, 800, 'linear')) : 0}">${line(loop, { width: 3, draw: trail })}</g>
      <g opacity="${seen}" ${move({ ...place, from: [30, 34] })}>
        <g opacity="${TONE}">${solid('M53 11 28.5 35.5 37 52z', { corner: 5 })}</g>${solid('M53 11 12 26l16.5 9.5z', { corner: 5 })}</g>`;
  },
};
