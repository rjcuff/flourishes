import { hit, hop } from '../engine/motion.js';
import { line, move, solid, squash } from '../engine/shapes.js';

const getRibbon = (tail) => `M16 16a6 6 0 0 1 6-6h20a6 6 0 0 1 6 6v36L32 ${41 + tail} 16 52z`;

// Lifts and stretches, lands with its whole weight, and the tail follows late.
export const saved = {
  name: 'saved', color: '#ffb224', length: 1150, impact: 150, keeps: true, toggles: true,
  sounds: [[0, 'tap', 0.4, 10], [142, 'drop', 0.9, 24]],
  draw(time, id, fill) {
    const lift = hop(time, 0, 75, 150);
    const land = hit(time - 150, 3.6, 0.34);
    const tilt = -3.5 * lift + 3.2 * hit(time - 150, 3, 0.38);
    const tail = 3.5 * lift - 4.8 * hit(time - 165, 3.4, 0.36);
    const ribbon = getRibbon(Number(tail.toFixed(2)));
    return `<g ${move({ ...squash(-0.07 * lift + 0.13 * land, [32, 52]), y: -6.5 * lift, turn: tilt })}>${line(ribbon)}
      <clipPath id="${id}-ink"><rect x="8" y="4" width="48" height="${(54 * fill).toFixed(2)}"/></clipPath><g clip-path="url(#${id}-ink)">${solid(ribbon, { corner: 5 })}</g></g>`;
  },
};
